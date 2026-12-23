// Reads the row lists out of an old-style page (the site before this update).
import vm from 'node:vm';
const LISTS = ['TITLES', 'BUNDLES', 'BUNDLES_ES', 'FREEBIES', 'NO_LOGIN', 'BOARD_GAMES', 'MUSIC', 'MUSIC_ES', 'DOWNLOADS', 'LATE', 'GUIDE', 'GUIDE_ES', 'SIM', 'WATCH', 'CHANNELS', 'CH_ES', 'CH_NAME_ES'];
export function rows(html) {
  const out = {};
  for (const name of LISTS) {
    const m = new RegExp('\\nconst ' + name + ' = ([\\[{][\\s\\S]*?\\n[\\]}]);').exec(html);
    if (!m) continue;
    let v; try { v = vm.runInNewContext('(' + m[1] + ')', {}, { timeout: 2000 }); } catch (e) { out[name] = { unreadable: true }; continue; }
    const map = {};
    (Array.isArray(v) ? v : Object.entries(v)).forEach(r => {
      let k = Array.isArray(r) ? String(r[0]) : r.t ? r.t + ' (' + r.y + ')' : String(r.n || r.name || r.id || JSON.stringify(r).slice(0, 60));
      while (k in map) k += ' #2';
      map[k] = JSON.stringify(r);
    });
    out[name] = map;
  }
  return out;
}
