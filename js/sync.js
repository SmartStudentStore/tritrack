// ============================================================
// Supabase account + cross-device sync (optional).
// Local-first: app always works from localStorage; when signed in,
// state is merged (checkbox OR / counter max) and pushed on change.
// ============================================================
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { loadState, saveState, mergeStates } from './storage.js';

const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

let client = null;
let user = null;
let pushTimer = null;
let listeners = [];

export const syncConfigured = () => !!(SUPABASE_URL && SUPABASE_ANON_KEY);
export const currentUser = () => user;
export function onSyncChange(fn) { listeners.push(fn); }
const notify = (status) => listeners.forEach(fn => fn(status, user));

export async function initSync() {
  if (!syncConfigured()) return;
  try {
    const { createClient } = await import(CDN);
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { data } = await client.auth.getSession();
    user = data?.session?.user || null;
    client.auth.onAuthStateChange((_ev, session) => {
      user = session?.user || null;
      notify(user ? 'signed-in' : 'signed-out');
      if (user) pullAndMerge();
    });
    if (user) { notify('signed-in'); await pullAndMerge(); }
    // re-sync when app regains focus (phone unlock, tab switch)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && user) pullAndMerge();
    });
  } catch (e) {
    console.warn('sync init failed', e);
    notify('error');
  }
}

export async function signUp(email, password) {
  const { error } = await client.auth.signUp({ email, password });
  return error?.message || null;
}

export async function signIn(email, password) {
  const { error } = await client.auth.signInWithPassword({ email, password });
  return error?.message || null;
}

export async function signOut() { await client.auth.signOut(); }

export async function pullAndMerge() {
  if (!client || !user) return;
  try {
    notify('syncing');
    const { data, error } = await client.from('tracker_state')
      .select('data').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    const local = loadState();
    const merged = data?.data ? mergeStates(local, data.data) : local;
    saveState(merged);
    await pushNow(merged);
    notify('synced');
    window.dispatchEvent(new CustomEvent('tritrack:remote-merge'));
  } catch (e) {
    console.warn('pull failed', e);
    notify('error');
  }
}

async function pushNow(state) {
  if (!client || !user) return;
  const { error } = await client.from('tracker_state').upsert({
    user_id: user.id,
    data: state,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}

// Debounced push — call after every local change.
export function schedulePush() {
  if (!client || !user) return;
  clearTimeout(pushTimer);
  pushTimer = setTimeout(async () => {
    try { notify('syncing'); await pushNow(loadState()); notify('synced'); }
    catch (e) { console.warn('push failed', e); notify('error'); }
  }, 1500);
}
