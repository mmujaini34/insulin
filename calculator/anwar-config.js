/* Public, browser-safe settings. The key is a publishable key; tables are closed and only the ins_* functions answer. */
window.ANWAR = (() => {
  const url = 'https://fjjavswshxsjvocrkjox.supabase.co', key = 'sb_publishable_RnfnO_UOIrny2cjCPvLoyg__pTvE9Ge';
  const rpc = async (fn, body, keepalive) => {
    const r = await fetch(`${url}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: key, 'content-type': 'application/json' }, body: JSON.stringify(body || {}), keepalive: !!keepalive });
    if (!r.ok) throw new Error('rpc ' + r.status);
    const s = await r.text(); return s ? JSON.parse(s) : null;
  };
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  try { for (const k of ['anwar_name', 'anwar_title', 'anwar_seen']) localStorage.removeItem(k); } catch (e) {} // left by the old welcome screen
  // Anonymous counters only: no name, no id, no readings are ever sent.
  const seen = new Set();
  const visit = (app) => {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Muscat' }), k = 'anwar_last_' + app, last = store.get(k);
    if (last === today || navigator.onLine === false) return;
    rpc('ins_visit', { p_app: app, p_title: 'none', p_last: last || null }, true).then(() => store.set(k, today)).catch(() => {});
  };
  const open = (app, section) => { const id = app + section; if (seen.has(id) || navigator.onLine === false) return; seen.add(id); rpc('ins_open', { p_app: app, p_section: section, p_title: 'none' }, true).catch(() => seen.delete(id)); };
  return { rpc, store, visit, open };
})();
