'use client';

import { useEffect } from 'react';
import { MARKUP } from './markup';
import { initApp } from './appLogic';
import { supabase } from '../lib/supabaseClient';

export default function Page() {
  // Mount the original UI, then run the (Supabase-backed) app logic once.
  useEffect(() => {
    initApp(supabase);
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
