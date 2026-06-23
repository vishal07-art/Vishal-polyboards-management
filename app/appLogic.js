// Vishal Polyboards — application logic.
// Original localStorage CRUD preserved 1:1; persistence swapped to Supabase + Supabase Auth.
// initApp(sb) is called once, client-side, after the markup is mounted in the DOM.

export function initApp(sb) {
  if (typeof window === 'undefined') return;
  if (window.__vpStarted) return;          // guard against any double-mount
  window.__vpStarted = true;

  /* ====== MISSING ENV GUARD ====== */
  if (!sb) {
    const ls = document.getElementById('login-sub');
    const lt = document.getElementById('login-title');
    if (lt) lt.textContent = 'Configuration needed';
    if (ls) ls.textContent = 'Supabase environment variables are missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.';
    return;
  }

  /* ====== HELPERS ====== */
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const inr = n => '₹' + (Number(n) || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const toast = msg => {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2400);
  };
  const todayISO = () => new Date().toISOString().slice(0, 10);

  /* ====== DATA LAYER (Supabase) ======
     STORE is an in-memory cache hydrated from Supabase. Render code reads it
     synchronously via DB.get(), exactly like the old localStorage version. */
  const TABLES = ['employees', 'attendance', 'production', 'materials', 'purchases', 'customers', 'invoices', 'payments'];
  const STORE = Object.fromEntries(TABLES.map(t => [t, []]));
  const DB = { get: (key) => STORE[key] || [] };

  async function reload() {
    const results = await Promise.all(TABLES.map(t => sb.from(t).select('*')));
    let firstErr = null;
    results.forEach((r, i) => {
      if (r.error) { firstErr = firstErr || r.error; console.error('load ' + TABLES[i], r.error); }
      STORE[TABLES[i]] = r.data || [];
    });
    if (firstErr) toast('⚠ ' + (firstErr.message || 'Could not load data — did you run schema.sql?'));
  }
  async function dbInsert(table, row) { const { error } = await sb.from(table).insert(row); if (error) throw error; }
  async function dbDelete(table, id) { const { error } = await sb.from(table).delete().eq('id', id); if (error) throw error; }
  async function dbUpdate(table, id, patch) { const { error } = await sb.from(table).update(patch).eq('id', id); if (error) throw error; }
  async function commit() { await reload(); renderAll(); }

  /* ====== AUTH ====== */
  const loginScreen = document.getElementById('login-screen');
  const appEl = document.getElementById('app');
  let shown = false;

  function showLogin() {
    appEl.style.display = 'none';
    loginScreen.style.display = 'flex';
  }
  async function openApp() {
    loginScreen.style.display = 'none';
    appEl.style.display = 'block';
    document.getElementById('today-date').textContent =
      new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    await reload();
    renderAll();
  }

  const loginBtn = document.getElementById('login-btn');
  loginBtn.addEventListener('click', async () => {
    const email = document.getElementById('email').value.trim();
    const pw = document.getElementById('pw').value;
    const errEl = document.getElementById('login-err');
    errEl.style.display = 'none';
    if (!email || !pw) { errEl.textContent = 'Enter your email and password.'; errEl.style.display = 'block'; return; }
    loginBtn.disabled = true; loginBtn.textContent = 'Signing in…';
    const { error } = await sb.auth.signInWithPassword({ email, password: pw });
    loginBtn.disabled = false; loginBtn.textContent = '🔓 Sign In';
    if (error) { errEl.textContent = '❌ ' + error.message; errEl.style.display = 'block'; }
    // success → onAuthStateChange opens the app
  });
  document.getElementById('email').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('pw').focus(); });
  document.getElementById('pw').addEventListener('keydown', e => { if (e.key === 'Enter') loginBtn.click(); });
  document.getElementById('lock-btn').addEventListener('click', async () => { await sb.auth.signOut(); });

  sb.auth.onAuthStateChange((_event, session) => {
    if (session && !shown) { shown = true; openApp(); }
    else if (!session) { shown = false; showLogin(); document.getElementById('pw').value = ''; }
  });

  /* ====== TABS ====== */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('page-' + btn.dataset.tab).classList.add('active');
      renderAll();
    });
  });

  /* ====== PRODUCT CHIPS ====== */
  function initChips(chipsId, inputId) {
    document.querySelectorAll('#' + chipsId + ' .chip').forEach(chip => {
      chip.addEventListener('click', () => {
        document.querySelectorAll('#' + chipsId + ' .chip').forEach(c => c.classList.remove('sel'));
        chip.classList.add('sel');
        document.getElementById(inputId).value = chip.dataset.val;
      });
    });
  }
  initChips('prod-chips', 'prod-name');
  initChips('inv-chips', 'inv-product');

  /* ====== EMPLOYEES ====== */
  document.getElementById('form-employee').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    try {
      await dbInsert('employees', { id: uid(), name: d.name, phone: d.phone, role: d.role, rate: parseFloat(d.rate) || 0, address: d.address });
      f.reset(); toast('✅ Employee added'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function renderEmployees() {
    const list = DB.get('employees');
    document.getElementById('employees-table').innerHTML = list.map(e => `
      <tr><td><strong>${e.name}</strong></td><td>${e.role || '-'}</td><td>${e.phone || '-'}</td>
      <td class="right"><strong>${inr(e.rate)}</strong>/hr</td><td style="max-width:200px;font-size:.82rem">${e.address || '-'}</td>
      <td><button class="btn-danger" onclick="delItem('employees','${e.id}')">Remove</button></td></tr>`)
      .join('') || `<tr><td colspan="6" class="muted-cell">No employees yet.</td></tr>`;
    const sel = document.getElementById('att-emp');
    sel.innerHTML = '<option value="">Select employee…</option>' + list.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
  }

  /* ====== ATTENDANCE ====== */
  document.getElementById('form-attendance').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    if (!d.empId) return toast('Pick an employee');
    try {
      await dbInsert('attendance', { id: uid(), empId: d.empId, date: d.date, hours: parseFloat(d.hours) || 0, status: d.status, note: d.note });
      f.reset(); toast('✅ Hours logged'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function renderAttendance() {
    const emps = DB.get('employees'), att = DB.get('attendance');
    const empMap = Object.fromEntries(emps.map(e => [e.id, e]));
    const sorted = [...att].sort((a, b) => b.date.localeCompare(a.date));
    const statusBadge = { present: '<span class="pill ok">Present</span>', half: '<span class="pill partial">Half Day</span>', absent: '<span class="pill due">Absent</span>' };
    document.getElementById('attendance-table').innerHTML = sorted.map(a => {
      const emp = empMap[a.empId], pay = emp ? a.hours * emp.rate : 0;
      return `<tr><td>${a.date}</td><td>${emp ? emp.name : '(removed)'}</td><td>${statusBadge[a.status] || '-'}</td>
        <td class="right">${a.hours}</td><td class="right"><strong>${inr(pay)}</strong></td><td>${a.note || '-'}</td>
        <td><button class="btn-danger" onclick="delItem('attendance','${a.id}')">Remove</button></td></tr>`;
    }).join('') || `<tr><td colspan="7" class="muted-cell">No attendance logged yet.</td></tr>`;
    const from = document.getElementById('pay-from').value, to = document.getElementById('pay-to').value;
    const totals = {};
    att.filter(a => (!from || a.date >= from) && (!to || a.date <= to)).forEach(a => { totals[a.empId] = (totals[a.empId] || 0) + a.hours; });
    document.getElementById('payroll-table').innerHTML = Object.entries(totals).map(([empId, hours]) => {
      const emp = empMap[empId]; if (!emp) return '';
      return `<tr><td><strong>${emp.name}</strong></td><td>${emp.role || '-'}</td><td class="right">${hours}</td><td class="right">${inr(emp.rate)}</td><td class="right"><strong style="color:var(--accent)">${inr(hours * emp.rate)}</strong></td></tr>`;
    }).join('') || `<tr><td colspan="5" class="muted-cell">No data in this range.</td></tr>`;
  }
  document.getElementById('pay-from').addEventListener('change', renderAttendance);
  document.getElementById('pay-to').addEventListener('change', renderAttendance);

  /* ====== PRODUCTION ====== */
  document.getElementById('form-production').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    try {
      await dbInsert('production', { id: uid(), date: d.date, product: d.product, qty: parseFloat(d.qty) || 0, unit: d.unit, shift: d.shift, note: d.note });
      f.reset(); document.querySelectorAll('#prod-chips .chip').forEach(c => c.classList.remove('sel'));
      toast('✅ Production logged'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function renderProduction() {
    const q = (document.getElementById('prod-search') || {}).value || '';
    let list = [...DB.get('production')].sort((a, b) => b.date.localeCompare(a.date));
    if (q) list = list.filter(p => p.product.toLowerCase().includes(q.toLowerCase()));
    document.getElementById('production-table').innerHTML = list.map(p => `
      <tr><td>${p.date}</td><td><strong>${p.product}</strong></td><td>${p.shift || '-'}</td>
      <td class="right">${p.qty.toLocaleString('en-IN')}</td><td>${p.unit}</td><td>${p.note || '-'}</td>
      <td><button class="btn-danger" onclick="delItem('production','${p.id}')">Remove</button></td></tr>`)
      .join('') || `<tr><td colspan="7" class="muted-cell">No production entries yet.</td></tr>`;
  }
  const prodSearch = document.getElementById('prod-search');
  if (prodSearch) prodSearch.addEventListener('input', renderProduction);

  /* ====== MATERIALS ====== */
  document.getElementById('form-material').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    try {
      await dbInsert('materials', { id: uid(), name: d.name, unit: d.unit, stock: parseFloat(d.stock) || 0, reorder: parseFloat(d.reorder) || 0, costpu: parseFloat(d.costpu) || 0 });
      f.reset(); toast('✅ Material added'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function renderMaterials() {
    const list = DB.get('materials');
    document.getElementById('materials-table').innerHTML = list.map(m => {
      const low = m.stock <= m.reorder, val = (m.stock || 0) * (m.costpu || 0);
      return `<tr><td><strong>${m.name}</strong></td><td class="right">${m.stock.toLocaleString('en-IN')}</td><td>${m.unit}</td>
        <td class="right">${inr(val)}</td>
        <td><span class="pill ${low ? 'low' : 'ok'}">${low ? '⚠ Low Stock' : '✔ OK'}</span></td>
        <td><button class="btn-danger" onclick="delItem('materials','${m.id}')">Remove</button></td></tr>`;
    }).join('') || `<tr><td colspan="6" class="muted-cell">No materials yet.</td></tr>`;
    const sel = document.getElementById('pur-mat');
    sel.innerHTML = '<option value="">Select material…</option>' + list.map(m => `<option value="${m.id}">${m.name} (${m.unit})</option>`).join('');
  }

  /* ====== PURCHASES ====== */
  document.getElementById('form-purchase').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    if (!d.materialId) return toast('Pick a material');
    const qty = parseFloat(d.qty) || 0, rate = parseFloat(d.rate) || 0;
    try {
      await dbInsert('purchases', { id: uid(), date: d.date, supplier: d.supplier, billno: d.billno, materialId: d.materialId, qty, rate, amount: qty * rate, paid: d.paid, note: d.note });
      const m = DB.get('materials').find(x => x.id === d.materialId);
      if (m) await dbUpdate('materials', m.id, { stock: (m.stock || 0) + qty });
      f.reset(); toast('✅ Purchase recorded, stock updated'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function renderPurchases() {
    const mats = DB.get('materials'), matMap = Object.fromEntries(mats.map(m => [m.id, m]));
    const list = [...DB.get('purchases')].sort((a, b) => b.date.localeCompare(a.date));
    document.getElementById('purchases-table').innerHTML = list.map(p => `
      <tr><td>${p.date}</td><td><strong>${p.supplier}</strong></td><td style="font-size:.8rem">${p.billno || '-'}</td>
      <td>${matMap[p.materialId] ? matMap[p.materialId].name : '(removed)'}</td>
      <td class="right">${p.qty}</td><td class="right">${inr(p.rate)}</td><td class="right"><strong>${inr(p.amount)}</strong></td>
      <td><span class="pill ${p.paid === 'paid' ? 'paid' : 'due'}">${p.paid === 'paid' ? 'Paid' : 'Due'}</span></td>
      <td><button class="btn-danger" onclick="delItem('purchases','${p.id}')">Remove</button></td></tr>`)
      .join('') || `<tr><td colspan="9" class="muted-cell">No purchase bills yet.</td></tr>`;
  }

  /* ====== CUSTOMERS ====== */
  document.getElementById('form-customer').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    try {
      await dbInsert('customers', { id: uid(), name: d.name, phone: d.phone, gst: d.gst, address: d.address, credit: parseFloat(d.credit) || 0 });
      f.reset(); toast('✅ Customer added'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function calcCustomerBalance(custId) {
    const inv = DB.get('invoices').filter(i => i.customerId === custId);
    const pay = DB.get('payments').filter(p => p.customerId === custId);
    const totalBilled = inv.reduce((s, i) => s + i.amount, 0);
    const totalPaid = pay.reduce((s, p) => s + p.amount, 0);
    return { totalBilled, totalPaid, balance: totalBilled - totalPaid };
  }
  function renderCustomers() {
    const list = DB.get('customers');
    document.getElementById('customers-table').innerHTML = list.map(c => {
      const { totalBilled, totalPaid, balance } = calcCustomerBalance(c.id);
      const cls = balance <= 0 ? 'paid' : (balance < totalBilled ? 'partial' : 'due');
      return `<tr><td><strong>${c.name}</strong></td><td>${c.phone || '-'}</td><td style="font-size:.8rem">${c.gst || '-'}</td>
        <td style="max-width:160px;font-size:.8rem">${c.address || '-'}</td>
        <td class="right">${c.credit ? inr(c.credit) : '–'}</td>
        <td class="right">${inr(totalBilled)}</td>
        <td class="right"><strong style="color:${balance > 0 ? 'var(--accent5)' : 'var(--accent3)'}">${inr(balance)}</strong></td>
        <td><button class="btn-danger" onclick="delItem('customers','${c.id}')">Remove</button></td></tr>`;
    }).join('') || `<tr><td colspan="8" class="muted-cell">No customers yet.</td></tr>`;
    const sels = ['inv-cust', 'pay-cust'];
    sels.forEach(sid => { const s = document.getElementById(sid); if (s) s.innerHTML = '<option value="">Select customer…</option>' + list.map(c => `<option value="${c.id}">${c.name}</option>`).join(''); });
  }

  /* ====== BILLING ====== */
  document.getElementById('form-invoice').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    if (!d.customerId) return toast('Pick a customer');
    const qty = parseFloat(d.qty) || 0, rate = parseFloat(d.rate) || 0, extra = parseFloat(d.extra) || 0;
    try {
      await dbInsert('invoices', { id: uid(), date: d.date, invno: d.invno, customerId: d.customerId, product: d.product, qty, unit: d.unit, rate, extra, amount: qty * rate + extra, note: d.note });
      f.reset(); document.querySelectorAll('#inv-chips .chip').forEach(c => c.classList.remove('sel'));
      toast('✅ Invoice created'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function getInvPaidAmount(invId) { return DB.get('payments').filter(p => p.invoiceId === invId).reduce((s, p) => s + p.amount, 0); }
  function renderInvoices() {
    const custs = DB.get('customers'), custMap = Object.fromEntries(custs.map(c => [c.id, c]));
    const q = (document.getElementById('inv-search') || {}).value || '';
    const filt = (document.getElementById('inv-filter') || {}).value || '';
    let list = [...DB.get('invoices')].sort((a, b) => b.date.localeCompare(a.date));
    if (q) list = list.filter(i => { const c = custMap[i.customerId]; return (c && c.name.toLowerCase().includes(q.toLowerCase())) || i.product.toLowerCase().includes(q.toLowerCase()); });
    document.getElementById('invoices-table').innerHTML = list.map(i => {
      const paid = getInvPaidAmount(i.id), balance = i.amount - paid;
      const status = balance <= 0 ? 'paid' : (paid > 0 ? 'partial' : 'due');
      if (filt && status !== filt) return '';
      return `<tr>
        <td>${i.date}</td><td style="font-size:.8rem">${i.invno || '-'}</td>
        <td><strong>${custMap[i.customerId] ? custMap[i.customerId].name : '(removed)'}</strong></td>
        <td>${i.product}</td><td class="right">${i.qty} ${i.unit || ''}</td><td class="right">${inr(i.rate)}</td>
        <td class="right"><strong>${inr(i.amount)}</strong></td>
        <td class="right" style="color:var(--accent3)"><strong>${inr(paid)}</strong></td>
        <td class="right" style="color:${balance > 0 ? 'var(--accent5)' : 'var(--accent3)'}"><strong>${inr(Math.max(0, balance))}</strong></td>
        <td><span class="pill ${status}">${status === 'paid' ? 'Paid' : status === 'partial' ? 'Partial' : 'Due'}</span></td>
        <td><button class="btn-danger" onclick="delItem('invoices','${i.id}')">Remove</button></td></tr>`;
    }).join('') || `<tr><td colspan="11" class="muted-cell">No invoices found.</td></tr>`;
  }
  const invSearch = document.getElementById('inv-search'), invFilter = document.getElementById('inv-filter');
  if (invSearch) invSearch.addEventListener('input', renderInvoices);
  if (invFilter) invFilter.addEventListener('change', renderInvoices);

  /* ====== PAYMENTS ====== */
  document.getElementById('pay-cust').addEventListener('change', function () {
    const custId = this.value;
    const invs = DB.get('invoices').filter(i => i.customerId === custId);
    const sel = document.getElementById('pay-inv');
    sel.innerHTML = '<option value="">General / Advance</option>' + invs.map(i => {
      const paid = getInvPaidAmount(i.id), bal = i.amount - paid;
      return `<option value="${i.id}">${i.date} — ${i.product} — ${inr(i.amount)} (Due: ${inr(Math.max(0, bal))})</option>`;
    }).join('');
  });
  document.getElementById('form-payment').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = Object.fromEntries(new FormData(f).entries());
    if (!d.customerId) return toast('Pick a customer');
    try {
      await dbInsert('payments', { id: uid(), date: d.date, customerId: d.customerId, invoiceId: d.invoiceId || '', amount: parseFloat(d.amount) || 0, mode: d.mode, ref: d.ref, note: d.note });
      f.reset(); toast('✅ Payment recorded'); await commit();
    } catch (err) { toast('❌ ' + (err.message || 'Save failed')); }
  });
  function renderPayments() {
    const custs = DB.get('customers'), custMap = Object.fromEntries(custs.map(c => [c.id, c]));
    const invs = DB.get('invoices'), invMap = Object.fromEntries(invs.map(i => [i.id, i]));
    const list = [...DB.get('payments')].sort((a, b) => b.date.localeCompare(a.date));
    const modeIcon = { cash: '💵', upi: '📱', bank: '🏦', cheque: '📄' };
    document.getElementById('payments-table').innerHTML = list.map(p => `
      <tr><td>${p.date}</td><td><strong>${custMap[p.customerId] ? custMap[p.customerId].name : '(removed)'}</strong></td>
      <td style="font-size:.8rem">${p.invoiceId && invMap[p.invoiceId] ? invMap[p.invoiceId].product + ' (' + invMap[p.invoiceId].date + ')' : 'General'}</td>
      <td>${(modeIcon[p.mode] || '') + ' ' + (p.mode || '-')}</td>
      <td class="right"><strong style="color:var(--accent3)">${inr(p.amount)}</strong></td>
      <td style="font-size:.8rem">${p.ref || '-'}</td><td>${p.note || '-'}</td>
      <td><button class="btn-danger" onclick="delItem('payments','${p.id}')">Remove</button></td></tr>`)
      .join('') || `<tr><td colspan="8" class="muted-cell">No payments recorded yet.</td></tr>`;
    // Dues table
    const allCustomers = DB.get('customers');
    document.getElementById('dues-table').innerHTML = allCustomers.map(c => {
      const { totalBilled, totalPaid, balance } = calcCustomerBalance(c.id);
      if (totalBilled === 0 && totalPaid === 0) return '';
      const cls = balance <= 0 ? 'paid' : (totalPaid > 0 ? 'partial' : 'due');
      return `<tr><td><strong>${c.name}</strong></td><td class="right">${inr(totalBilled)}</td>
        <td class="right" style="color:var(--accent3)">${inr(totalPaid)}</td>
        <td class="right" style="color:${balance > 0 ? 'var(--accent5)' : 'var(--accent3)'}"><strong>${inr(Math.max(0, balance))}</strong></td>
        <td><span class="pill ${cls}">${cls === 'paid' ? 'Cleared' : cls === 'partial' ? 'Partial' : 'Due'}</span></td></tr>`;
    }).join('') || `<tr><td colspan="5" class="muted-cell">No billing data yet.</td></tr>`;
  }

  /* ====== DASHBOARD ====== */
  function renderDashboard() {
    const emps = DB.get('employees'), mats = DB.get('materials'), prod = DB.get('production');
    const inv = DB.get('invoices'), pur = DB.get('purchases'), pay = DB.get('payments');
    const month = todayISO().slice(0, 7);
    const salesMonth = inv.filter(i => i.date && i.date.startsWith(month)).reduce((s, i) => s + i.amount, 0);
    const purMonth = pur.filter(p => p.date && p.date.startsWith(month)).reduce((s, p) => s + p.amount, 0);
    const totalBilled = inv.reduce((s, i) => s + i.amount, 0);
    const totalCollected = pay.reduce((s, p) => s + p.amount, 0);
    const dueFromCust = totalBilled - totalCollected;
    const dueToSupp = pur.filter(p => p.paid === 'due').reduce((s, p) => s + p.amount, 0);
    const lowStock = mats.filter(m => m.stock <= m.reorder).length;
    document.getElementById('dash-cards').innerHTML = `
      <div class="stat s1"><div class="icon">👷</div><div class="n">${emps.length}</div><div class="l">Employees</div></div>
      <div class="stat s2"><div class="icon">💰</div><div class="n">${inr(salesMonth)}</div><div class="l">Sales This Month</div></div>
      <div class="stat s3"><div class="icon">🧾</div><div class="n">${inr(purMonth)}</div><div class="l">Purchases This Month</div></div>
      <div class="stat s4"><div class="icon">⏳</div><div class="n">${inr(dueFromCust)}</div><div class="l">Due from Customers</div></div>
      <div class="stat s5"><div class="icon">📤</div><div class="n">${inr(dueToSupp)}</div><div class="l">Due to Suppliers</div></div>
      <div class="stat s6"><div class="icon">⚠</div><div class="n">${lowStock}</div><div class="l">Low Stock Alerts</div></div>
    `;
    const recent = [
      ...prod.map(p => ({ date: p.date, icon: '⚙️', type: 'Production', text: `${p.qty} ${p.unit} ${p.product}` })),
      ...inv.map(i => ({ date: i.date, icon: '🧾', type: 'Invoice', text: `${i.product} — ${inr(i.amount)}` })),
      ...pay.map(p => ({ date: p.date, icon: '💳', type: 'Payment', text: `Received ${inr(p.amount)}` })),
      ...pur.map(p => ({ date: p.date, icon: '📦', type: 'Purchase', text: `From ${p.supplier} — ${inr(p.amount)}` }))
    ].filter(x => x.date).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12);
    document.getElementById('dash-recent').innerHTML = recent.map(r => `<tr><td style="width:110px;color:var(--muted)">${r.date}</td><td><span style="margin-right:6px">${r.icon}</span><span style="background:#EEF2FF;color:var(--accent);font-size:.7rem;font-weight:700;padding:2px 7px;border-radius:10px;margin-right:6px">${r.type}</span></td><td>${r.text}</td></tr>`)
      .join('') || `<tr><td colspan="3" class="muted-cell">Nothing logged yet — start adding production, invoices, or purchases.</td></tr>`;
    const custs = DB.get('customers'), custMap = Object.fromEntries(custs.map(c => [c.id, c]));
    const duesRows = inv.map(i => {
      const paid = getInvPaidAmount(i.id), balance = i.amount - paid;
      if (balance <= 0) return '';
      const c = custMap[i.customerId];
      return `<tr><td><strong>${c ? c.name : '(removed)'}</strong></td><td>${i.date}</td><td>${i.product}</td>
        <td class="right">${inr(i.amount)}</td><td class="right" style="color:var(--accent3)">${inr(paid)}</td>
        <td class="right"><strong style="color:var(--accent5)">${inr(balance)}</strong></td></tr>`;
    }).filter(Boolean);
    document.getElementById('dash-dues').innerHTML = duesRows.join('') || `<tr><td colspan="6" class="muted-cell">No pending dues 🎉</td></tr>`;
  }

  /* ====== REPORTS ====== */
  function renderReports() {
    const att = DB.get('attendance'), emps = DB.get('employees'), prod = DB.get('production');
    const inv = DB.get('invoices'), pur = DB.get('purchases'), pay = DB.get('payments');
    const empMap = Object.fromEntries(emps.map(e => [e.id, e]));
    const years = new Set();
    [...att, ...prod, ...inv, ...pur, ...pay].forEach(x => { if (x.date) years.add(x.date.slice(0, 4)); });
    years.add(new Date().getFullYear().toString());
    const yearSel = document.getElementById('report-year');
    const prevVal = yearSel.value;
    const yearList = [...years].sort().reverse();
    yearSel.innerHTML = yearList.map(y => `<option value="${y}">${y}</option>`).join('');
    if (prevVal && yearList.includes(prevVal)) yearSel.value = prevVal;
    const year = yearSel.value || yearList[0];
    const monthly = Array.from({ length: 12 }, () => ({ prod: 0, sales: 0, collected: 0, pur: 0, payroll: 0 }));
    prod.filter(p => p.date && p.date.startsWith(year)).forEach(p => { monthly[+p.date.slice(5, 7) - 1].prod += p.qty; });
    inv.filter(i => i.date && i.date.startsWith(year)).forEach(i => { monthly[+i.date.slice(5, 7) - 1].sales += i.amount; });
    pay.filter(p => p.date && p.date.startsWith(year)).forEach(p => { monthly[+p.date.slice(5, 7) - 1].collected += p.amount; });
    pur.filter(p => p.date && p.date.startsWith(year)).forEach(p => { monthly[+p.date.slice(5, 7) - 1].pur += p.amount; });
    att.filter(a => a.date && a.date.startsWith(year)).forEach(a => { const emp = empMap[a.empId]; if (!emp) return; monthly[+a.date.slice(5, 7) - 1].payroll += a.hours * emp.rate; });
    const mn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    document.getElementById('report-table').innerHTML = monthly.map((m, idx) => {
      const net = m.collected - m.pur - m.payroll;
      return `<tr><td><strong>${mn[idx]}</strong></td><td class="right">${m.prod || '–'}</td><td class="right">${inr(m.sales)}</td><td class="right" style="color:var(--accent3)">${inr(m.collected)}</td><td class="right">${inr(m.pur)}</td><td class="right">${inr(m.payroll)}</td><td class="right"><strong style="color:${net >= 0 ? 'var(--accent3)' : 'var(--accent5)'}">${inr(net)}</strong></td></tr>`;
    }).join('');
    const totals = monthly.reduce((s, m) => ({ prod: s.prod + m.prod, sales: s.sales + m.sales, collected: s.collected + m.collected, pur: s.pur + m.pur, payroll: s.payroll + m.payroll }), { prod: 0, sales: 0, collected: 0, pur: 0, payroll: 0 });
    const net = totals.collected - totals.pur - totals.payroll;
    document.getElementById('report-cards').innerHTML = `
      <div class="stat s1"><div class="icon">⚙️</div><div class="n">${totals.prod.toLocaleString('en-IN')}</div><div class="l">Total Production (${year})</div></div>
      <div class="stat s2"><div class="icon">🧾</div><div class="n">${inr(totals.sales)}</div><div class="l">Total Billed</div></div>
      <div class="stat s3"><div class="icon">💳</div><div class="n">${inr(totals.collected)}</div><div class="l">Total Collected</div></div>
      <div class="stat s4"><div class="icon">📦</div><div class="n">${inr(totals.pur)}</div><div class="l">Total Purchases</div></div>
      <div class="stat s5"><div class="icon">👷</div><div class="n">${inr(totals.payroll)}</div><div class="l">Total Payroll</div></div>
      <div class="stat s6"><div class="icon">📈</div><div class="n">${inr(net)}</div><div class="l">Net Estimate</div></div>
    `;
  }
  document.getElementById('report-year').addEventListener('change', renderReports);

  /* ====== SETTINGS ====== */
  document.getElementById('export-btn').addEventListener('click', () => {
    const data = Object.fromEntries(TABLES.map(k => [k, DB.get(k)]));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `vishal-polyboards-backup-${todayISO()}.json`; a.click();
  });
  document.getElementById('import-btn').addEventListener('click', () => {
    const file = document.getElementById('import-file').files[0];
    if (!file) return toast('Choose a backup file first');
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const data = JSON.parse(reader.result);
        for (const t of TABLES) {
          if (Array.isArray(data[t]) && data[t].length) {
            const { error } = await sb.from(t).upsert(data[t]);
            if (error) throw error;
          }
        }
        toast('✅ Backup restored'); await commit();
      } catch (e) { toast('❌ Could not restore: ' + (e.message || 'bad file')); }
    };
    reader.readAsText(file);
  });
  document.getElementById('change-pw-btn').addEventListener('click', async () => {
    const v = document.getElementById('new-pw').value;
    if (!v) return toast('Enter a new password');
    const { error } = await sb.auth.updateUser({ password: v });
    if (error) return toast('❌ ' + error.message);
    document.getElementById('new-pw').value = ''; toast('✅ Password updated');
  });

  /* ====== DELETE (global for inline onclick) ====== */
  window.delItem = async function (key, id) {
    if (!confirm('Remove this entry?')) return;
    try { await dbDelete(key, id); toast('🗑 Removed'); await commit(); }
    catch (err) { toast('❌ ' + (err.message || 'Delete failed')); }
  };

  /* ====== RENDER ALL ====== */
  function renderAll() {
    renderEmployees(); renderAttendance(); renderProduction(); renderMaterials();
    renderPurchases(); renderCustomers(); renderInvoices(); renderPayments();
    renderDashboard(); renderReports();
  }
}
