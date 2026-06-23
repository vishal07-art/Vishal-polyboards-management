// Auto-generated from vishal_polyboards_1.html — original UI markup, kept 1:1.
export const MARKUP = `
<!-- LOGIN -->
<div id="login-screen">
  <div class="login-card">
    <div class="logo">🏭</div>
    <h1 id="login-title">Vishal Polyboards</h1>
    <p id="login-sub">Sign in to your management system.</p>
    <label for="email">Email</label>
    <input id="email" type="email" autocomplete="username" placeholder="you@company.com"/>
    <div style="height:10px"></div>
    <label for="pw">Password</label>
    <input id="pw" type="password" autocomplete="current-password" placeholder="Enter password…"/>
    <div style="height:12px"></div>
    <button class="btn" style="width:100%" id="login-btn">🔓 Sign In</button>
    <div class="err" id="login-err">❌ Incorrect email or password.</div>
  </div>
  <div class="login-brand">Vishal Polyboards · Management System v2</div>
</div>

<!-- APP -->
<div id="app">
<div class="shell">

  <!-- SIDEBAR -->
  <div class="sidebar">
    <div class="brand">
      <div class="brand-logo">🏭</div>
      <div class="brand-name">Vishal Polyboards</div>
      <div class="brand-sub">Management System</div>
      <div class="est-badge">Est. 2009 · 15 Years</div>
    </div>
    <nav class="tabs">
      <div class="tab-section">Overview</div>
      <button class="tab-btn active" data-tab="dashboard"><span class="icon">📊</span>Dashboard</button>
      <div class="tab-section">People</div>
      <button class="tab-btn" data-tab="employees"><span class="icon">👷</span>Employees</button>
      <button class="tab-btn" data-tab="attendance"><span class="icon">🗓️</span>Attendance & Payroll</button>
      <div class="tab-section">Operations</div>
      <button class="tab-btn" data-tab="production"><span class="icon">⚙️</span>Daily Production</button>
      <button class="tab-btn" data-tab="materials"><span class="icon">📦</span>Raw Materials</button>
      <button class="tab-btn" data-tab="purchases"><span class="icon">🧾</span>Purchase Bills</button>
      <div class="tab-section">Sales</div>
      <button class="tab-btn" data-tab="customers"><span class="icon">🤝</span>Customers</button>
      <button class="tab-btn" data-tab="billing"><span class="icon">💰</span>Billing / Sales</button>
      <button class="tab-btn" data-tab="payments"><span class="icon">💳</span>Customer Payments</button>
      <div class="tab-section">Admin</div>
      <button class="tab-btn" data-tab="reports"><span class="icon">📈</span>Reports</button>
      <button class="tab-btn" data-tab="settings"><span class="icon">⚙️</span>Settings & Backup</button>
    </nav>
    <div class="sidebar-foot">
      <button id="lock-btn">🔒 Lock System</button>
    </div>
  </div>

  <!-- MAIN -->
  <div class="main">

    <!-- DASHBOARD -->
    <div class="page active" id="page-dashboard">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Overview</div>
          <h2>Dashboard</h2>
          <div class="sub" id="today-date"></div>
        </div>
      </div>
      <div class="cards" id="dash-cards"></div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Recent Activity</h3></div>
        <div class="table-wrap">
          <table><thead><tr><th>Date</th><th>Activity</th><th>Detail</th></tr></thead>
          <tbody id="dash-recent"></tbody></table>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-red"></div><h3>Pending Customer Dues</h3></div>
        <div class="table-wrap">
          <table><thead><tr><th>Customer</th><th>Invoice Date</th><th>Product</th><th class="right">Total Bill</th><th class="right">Paid</th><th class="right">Balance Due</th></tr></thead>
          <tbody id="dash-dues"></tbody></table>
        </div>
      </div>
    </div>

    <!-- EMPLOYEES -->
    <div class="page" id="page-employees">
      <div class="page-header">
        <div>
          <div class="breadcrumb">People</div>
          <h2>Employees</h2>
          <div class="sub">Manage worker records, roles, and hourly wages.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Add New Employee</h3></div>
        <form id="form-employee" class="grid-form">
          <div><label>Full Name *</label><input name="name" required placeholder="e.g. Rajan Kumar"></div>
          <div><label>Phone Number</label><input name="phone" placeholder="10-digit mobile"></div>
          <div><label>Role / Designation</label><input name="role" placeholder="e.g. Machine Operator"></div>
          <div><label>Hourly Rate (₹) *</label><input name="rate" type="number" step="0.01" required placeholder="e.g. 80"></div>
          <div class="full"><label>Address</label><input name="address" placeholder="Full address"></div>
          <div><button class="btn" type="submit">➕ Add Employee</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-orange"></div><h3>All Employees</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Name</th><th>Role</th><th>Phone</th><th class="right">Hourly Rate</th><th>Address</th><th></th></tr></thead>
          <tbody id="employees-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- ATTENDANCE -->
    <div class="page" id="page-attendance">
      <div class="page-header">
        <div>
          <div class="breadcrumb">People</div>
          <h2>Attendance &amp; Payroll</h2>
          <div class="sub">Log daily hours. Payroll is auto-calculated as Hours × Rate.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Log Today's Hours</h3></div>
        <form id="form-attendance" class="grid-form">
          <div><label>Employee *</label><select name="empId" id="att-emp" required><option value="">Select employee…</option></select></div>
          <div><label>Date *</label><input name="date" type="date" required></div>
          <div><label>Hours Worked *</label><input name="hours" type="number" step="0.25" min="0" required placeholder="e.g. 8"></div>
          <div><label>Status</label><select name="status"><option value="present">Present</option><option value="half">Half Day</option><option value="absent">Absent</option></select></div>
          <div class="full"><label>Note (optional)</label><input name="note" placeholder="any remark"></div>
          <div><button class="btn btn-green" type="submit">✔ Log Hours</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-yellow"></div><h3>Payroll Summary</h3></div>
        <div class="toolbar">
          <span style="font-size:.82rem;color:var(--muted)">Filter by date range:</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <div><label style="margin-bottom:3px">From</label><input type="date" id="pay-from"></div>
            <div><label style="margin-bottom:3px">To</label><input type="date" id="pay-to"></div>
          </div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Employee</th><th>Role</th><th class="right">Total Hours</th><th class="right">Rate/hr</th><th class="right">Total Pay Due</th></tr></thead>
          <tbody id="payroll-table"></tbody>
        </table></div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-green"></div><h3>Attendance Log</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Employee</th><th>Status</th><th class="right">Hours</th><th class="right">Pay</th><th>Note</th><th></th></tr></thead>
          <tbody id="attendance-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- PRODUCTION -->
    <div class="page" id="page-production">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Operations</div>
          <h2>Daily Production</h2>
          <div class="sub">Record output for each board type every day.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Add Production Entry</h3></div>
        <div style="margin-bottom:10px">
          <label>Quick Select Product</label>
          <div class="product-chips" id="prod-chips">
            <div class="chip" data-val="Grey Board">Grey Board</div>
            <div class="chip" data-val="Duplex Board">Duplex Board</div>
            <div class="chip" data-val="White Back Board">White Back Board</div>
            <div class="chip" data-val="Kraft Board">Kraft Board</div>
            <div class="chip" data-val="Chip Board">Chip Board</div>
            <div class="chip" data-val="Laminated Board">Laminated Board</div>
          </div>
        </div>
        <form id="form-production" class="grid-form">
          <div><label>Date *</label><input name="date" type="date" required></div>
          <div><label>Board / Product *</label><input name="product" id="prod-name" required placeholder="or type product name"></div>
          <div><label>Quantity *</label><input name="qty" type="number" step="0.01" required placeholder="0"></div>
          <div><label>Unit</label><select name="unit"><option>kg</option><option>tonnes</option><option>sheets</option><option>rolls</option><option>bundles</option></select></div>
          <div><label>Shift</label><select name="shift"><option value="morning">Morning</option><option value="afternoon">Afternoon</option><option value="night">Night</option><option value="full">Full Day</option></select></div>
          <div class="full"><label>Note</label><input name="note" placeholder="machine no., batch, remark…"></div>
          <div><button class="btn btn-orange" type="submit">➕ Add Entry</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-green"></div><h3>Production Log</h3></div>
        <div class="toolbar">
          <div class="search-bar"><input type="text" id="prod-search" placeholder="Search product…"></div>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Product</th><th>Shift</th><th class="right">Qty</th><th>Unit</th><th>Note</th><th></th></tr></thead>
          <tbody id="production-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- MATERIALS -->
    <div class="page" id="page-materials">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Operations</div>
          <h2>Raw Materials</h2>
          <div class="sub">Track stock levels. Stock increases when a purchase bill is recorded.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Add Raw Material</h3></div>
        <form id="form-material" class="grid-form">
          <div><label>Material Name *</label><input name="name" required placeholder="e.g. Waste Paper"></div>
          <div><label>Unit</label><select name="unit"><option>kg</option><option>tonnes</option><option>bundles</option><option>litres</option><option>pieces</option></select></div>
          <div><label>Opening Stock</label><input name="stock" type="number" step="0.01" value="0"></div>
          <div><label>Reorder Level (alert below)</label><input name="reorder" type="number" step="0.01" value="0"></div>
          <div><label>Approx. Cost / Unit (₹)</label><input name="costpu" type="number" step="0.01" value="0"></div>
          <div><button class="btn" type="submit">➕ Add Material</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-orange"></div><h3>Inventory</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Material</th><th class="right">Stock</th><th>Unit</th><th class="right">Est. Value</th><th>Status</th><th></th></tr></thead>
          <tbody id="materials-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- PURCHASES -->
    <div class="page" id="page-purchases">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Operations</div>
          <h2>Purchase Bills</h2>
          <div class="sub">Record raw material purchases. Stock auto-updates. Track what's owed to suppliers.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Add Purchase Bill</h3></div>
        <form id="form-purchase" class="grid-form">
          <div><label>Bill Date *</label><input name="date" type="date" required></div>
          <div><label>Supplier Name *</label><input name="supplier" required placeholder="Supplier / party name"></div>
          <div><label>Invoice / Bill No.</label><input name="billno" placeholder="e.g. INV-2024-001"></div>
          <div><label>Material *</label><select name="materialId" id="pur-mat" required><option value="">Select material…</option></select></div>
          <div><label>Quantity *</label><input name="qty" type="number" step="0.01" required placeholder="0"></div>
          <div><label>Rate (₹/unit) *</label><input name="rate" type="number" step="0.01" required placeholder="0"></div>
          <div><label>Payment Status</label><select name="paid"><option value="due">Due (Credit)</option><option value="paid">Paid (Cash/Bank)</option></select></div>
          <div class="full"><label>Note</label><input name="note" placeholder="transport, quality, remark…"></div>
          <div><button class="btn btn-orange" type="submit">➕ Add Bill</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-green"></div><h3>Purchase History</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Supplier</th><th>Bill No.</th><th>Material</th><th class="right">Qty</th><th class="right">Rate</th><th class="right">Amount</th><th>Status</th><th></th></tr></thead>
          <tbody id="purchases-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- CUSTOMERS -->
    <div class="page" id="page-customers">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Sales</div>
          <h2>Customers</h2>
          <div class="sub">Manage customer master data.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Add Customer</h3></div>
        <form id="form-customer" class="grid-form">
          <div><label>Customer / Company Name *</label><input name="name" required placeholder="Name or company"></div>
          <div><label>Phone Number</label><input name="phone" placeholder="Mobile / office"></div>
          <div><label>GST Number</label><input name="gst" placeholder="GSTIN (optional)"></div>
          <div class="full"><label>Address</label><input name="address" placeholder="Full delivery / office address"></div>
          <div><label>Credit Limit (₹)</label><input name="credit" type="number" step="0.01" value="0" placeholder="0 = no limit"></div>
          <div><button class="btn" type="submit">➕ Add Customer</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-orange"></div><h3>All Customers</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Name</th><th>Phone</th><th>GST</th><th>Address</th><th class="right">Credit Limit</th><th class="right">Total Billed</th><th class="right">Balance Due</th><th></th></tr></thead>
          <tbody id="customers-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- BILLING -->
    <div class="page" id="page-billing">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Sales</div>
          <h2>Billing / Sales Invoices</h2>
          <div class="sub">Create invoices for 6 product varieties. Track amount billed vs amount due.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>New Invoice</h3></div>
        <div style="margin-bottom:12px">
          <label>Quick Select Product</label>
          <div class="product-chips" id="inv-chips">
            <div class="chip" data-val="Grey Board">Grey Board</div>
            <div class="chip" data-val="Duplex Board">Duplex Board</div>
            <div class="chip" data-val="White Back Board">White Back Board</div>
            <div class="chip" data-val="Kraft Board">Kraft Board</div>
            <div class="chip" data-val="Chip Board">Chip Board</div>
            <div class="chip" data-val="Laminated Board">Laminated Board</div>
          </div>
        </div>
        <form id="form-invoice" class="grid-form">
          <div><label>Invoice Date *</label><input name="date" type="date" required></div>
          <div><label>Invoice No.</label><input name="invno" placeholder="e.g. VP-2024-001"></div>
          <div><label>Customer *</label><select name="customerId" id="inv-cust" required><option value="">Select customer…</option></select></div>
          <div><label>Product *</label><input name="product" id="inv-product" required placeholder="Board type"></div>
          <div><label>Quantity *</label><input name="qty" type="number" step="0.01" required placeholder="0"></div>
          <div><label>Unit</label><select name="unit"><option>kg</option><option>tonnes</option><option>sheets</option><option>bundles</option></select></div>
          <div><label>Rate (₹/unit) *</label><input name="rate" type="number" step="0.01" required placeholder="0"></div>
          <div><label>Transport / Extra (₹)</label><input name="extra" type="number" step="0.01" value="0"></div>
          <div class="full"><label>Note / Remarks</label><input name="note" placeholder="delivery terms, special instructions…"></div>
          <div><button class="btn" type="submit">🧾 Create Invoice</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-orange"></div><h3>All Invoices</h3></div>
        <div class="toolbar">
          <div class="search-bar"><input type="text" id="inv-search" placeholder="Search customer / product…"></div>
          <select id="inv-filter"><option value="">All Status</option><option value="due">Due</option><option value="partial">Partial</option><option value="paid">Paid</option></select>
        </div>
        <div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Inv. No.</th><th>Customer</th><th>Product</th><th class="right">Qty</th><th class="right">Rate</th><th class="right">Bill Amount</th><th class="right">Amount Paid</th><th class="right">Balance Due</th><th>Status</th><th></th></tr></thead>
          <tbody id="invoices-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- CUSTOMER PAYMENTS -->
    <div class="page" id="page-payments">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Sales</div>
          <h2>Customer Payments</h2>
          <div class="sub">Record money received from customers against their invoices.</div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-green"></div><h3>Record Payment Received</h3></div>
        <form id="form-payment" class="grid-form">
          <div><label>Payment Date *</label><input name="date" type="date" required></div>
          <div><label>Customer *</label><select name="customerId" id="pay-cust" required><option value="">Select customer…</option></select></div>
          <div><label>Against Invoice</label><select name="invoiceId" id="pay-inv"><option value="">General / Advance</option></select></div>
          <div><label>Amount Received (₹) *</label><input name="amount" type="number" step="0.01" required placeholder="0"></div>
          <div><label>Payment Mode</label><select name="mode"><option value="cash">Cash</option><option value="upi">UPI / GPay</option><option value="bank">Bank Transfer</option><option value="cheque">Cheque</option></select></div>
          <div><label>Reference / UTR No.</label><input name="ref" placeholder="transaction reference"></div>
          <div class="full"><label>Note</label><input name="note" placeholder="remark…"></div>
          <div><button class="btn btn-green" type="submit">✔ Record Payment</button></div>
        </form>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-red"></div><h3>Customer Dues Overview</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Customer</th><th class="right">Total Billed</th><th class="right">Total Received</th><th class="right">Balance Due</th><th>Status</th></tr></thead>
          <tbody id="dues-table"></tbody>
        </table></div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Payment History</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Date</th><th>Customer</th><th>Invoice</th><th>Mode</th><th class="right">Amount</th><th>Reference</th><th>Note</th><th></th></tr></thead>
          <tbody id="payments-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- REPORTS -->
    <div class="page" id="page-reports">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Admin</div>
          <h2>Reports</h2>
          <div class="sub">Monthly and annual summary of sales, purchases, production and payroll.</div>
        </div>
        <select id="report-year" style="width:auto;min-width:100px"></select>
      </div>
      <div class="cards" id="report-cards"></div>
      <div class="panel">
        <div class="panel-header"><div class="dot dot-blue"></div><h3>Month-by-Month Summary</h3></div>
        <div class="table-wrap"><table>
          <thead><tr><th>Month</th><th class="right">Production</th><th class="right">Sales (₹)</th><th class="right">Collected (₹)</th><th class="right">Purchases (₹)</th><th class="right">Payroll (₹)</th><th class="right">Net (₹)</th></tr></thead>
          <tbody id="report-table"></tbody>
        </table></div>
      </div>
    </div>

    <!-- SETTINGS -->
    <div class="page" id="page-settings">
      <div class="page-header">
        <div>
          <div class="breadcrumb">Admin</div>
          <h2>Settings &amp; Backup</h2>
          <div class="sub">Protect and back up your company data regularly.</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px">
        <div class="panel">
          <div class="panel-header"><div class="dot dot-green"></div><h3>📥 Backup Data</h3></div>
          <p style="font-size:.84rem;color:var(--muted);margin-bottom:14px">All data is stored in this browser. Download a backup file regularly. Clearing browser data will erase everything.</p>
          <button class="btn btn-green" id="export-btn">⬇ Download Backup (.json)</button>
        </div>
        <div class="panel">
          <div class="panel-header"><div class="dot dot-orange"></div><h3>📤 Restore Data</h3></div>
          <p style="font-size:.84rem;color:var(--muted);margin-bottom:14px">Upload a previously downloaded backup file to restore all records.</p>
          <input type="file" id="import-file" accept=".json" style="margin-bottom:10px">
          <button class="btn btn-ghost btn" id="import-btn">⬆ Restore from File</button>
        </div>
        <div class="panel">
          <div class="panel-header"><div class="dot dot-red"></div><h3>🔐 Change Password</h3></div>
          <p style="font-size:.84rem;color:var(--muted);margin-bottom:14px">Update your login password. You'll need to re-enter it next time.</p>
          <label>New Password</label>
          <input id="new-pw" type="password" placeholder="Enter new password" style="margin-bottom:10px">
          <button class="btn" id="change-pw-btn">Update Password</button>
        </div>
        <div class="panel">
          <div class="panel-header"><div class="dot dot-blue"></div><h3>🏭 Company Info</h3></div>
          <div style="font-size:.84rem;line-height:1.8;color:var(--muted)">
            <strong style="color:var(--text)">Vishal Polyboards</strong><br>
            Established: 2009 (15 years)<br>
            System Version: v2.0<br>
            Products: Grey Board, Duplex Board, White Back Board, Kraft Board, Chip Board, Laminated Board
          </div>
        </div>
      </div>
    </div>

  </div><!-- /main -->
</div><!-- /shell -->
</div><!-- /app -->

<div id="toast"></div>
`;
