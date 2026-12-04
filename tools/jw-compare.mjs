import fs from 'fs';
const CACHE='tools/jw-spot-results.json';
const html=fs.readFileSync('files/index.html','utf8');
const s=html.indexOf('const TITLES = ['),e=html.indexOf('\n];',s);
const TITLES=new Function('return '+html.slice(s+'const TITLES = '.length,e+2))();
const cache=JSON.parse(fs.readFileSync(CACHE,'utf8'));

function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const r=rng(20261202);const idx=TITLES.map((_,i)=>i);
for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
const sample=idx.slice(0,80).sort((a,b)=>a-b).map(i=>TITLES[i]);

function mapPkg(p,m){
  const n=(p||'').toLowerCase();
  if(!n) return null;
  if(n.includes('bfi'))return 'BFI Player';
  if(n.includes('curzon'))return 'Curzon';
  if(n.includes('itv'))return 'ITVX';
  if(n.includes('channel 4')||n.includes('all 4')||n.includes('channel4'))return 'Channel 4';
  if(n.includes('channel 5')||n.includes('my5'))return 'Channel 5';
  if(n.includes('bbc'))return 'BBC iPlayer';
  if(n.includes('netflix'))return 'Netflix';
  if(n.includes('hbo max')||n==='max'||n.includes('hbo'))return 'HBO Max';
  if(n.includes('now')) return 'NOW';
  if(n.includes('sky cinema')) return 'NOW (Sky Cinema)';
  if(n.includes('freevee')||n.includes('free'))return 'Prime Video Free';
  if(n.includes('prime')) return (m==='RENT'||m==='BUY')?'Amazon Video':'Prime Video';
  if(n.includes('amazon')) return 'Amazon Video';
  if(n.includes('disney'))return 'Disney+';
  if(n.includes('paramount'))return 'Paramount+';
  if(n.includes('apple tv'))return 'Apple TV Store';
  if(n.includes('mubi'))return 'MUBI';
  if(n.includes('crunchyroll'))return 'Crunchyroll';
  if(n.includes('tubi'))return 'Tubi';
  if(n.includes('plex'))return 'Plex';
  if(n.includes('rakuten'))return 'Rakuten TV';
  if(n.includes('pluto'))return 'Pluto TV';
  if(n.includes('youtube'))return 'YouTube';
  return null;
}
const norm=v=>v.replace(' (from 6 Dec)','').replace('NOW (Sky Cinema)','NOW');
let rows=[];
for(const t of sample){
  const c=cache[t.t]; if(!c||c.error){rows.push({t,ok:false});continue;}
  // pick candidate with closest title+year
  let best=c.cands[0]||null;
  const tl=t.t.toLowerCase().replace(/[^a-z0-9]/g,'');
  for(const cd of c.cands){ if(!cd.title)continue; const cl=cd.title.toLowerCase().replace(/[^a-z0-9]/g,''); if((cl===tl)&&(!t.y||cd.year===t.y)){best=cd;break;} }
  const set=new Set();
  for(const o of best?.offers||[]){const k=mapPkg(o.p,o.m); if(k)set.add(k);}
  const mine=new Set(t.s.map(norm));
  const jw=new Set([...set].map(norm));
  const missing=[...mine].filter(x=>!jw.has(x));
  const extra=[...jw].filter(x=>!mine.has(x));
  const unmatched=[...new Set((best?.offers||[]).map(o=>o.p+'/'+o.m).filter(x=>!mapPkg(x.split('/')[0],x.split('/')[1])))];
  rows.push({t,ok:true,got:best?.title+' '+best?.year,jw:[...set].sort(),missing,extra,unmatched});
}
const bad=rows.filter(r=>!r.ok||r.missing.length||r.extra.length);
console.log('checked',rows.length,'clean',rows.length-bad.length,'flagged',bad.length);
for(const b of bad){
  console.log('\n--- '+b.t.t+' ('+b.t.y+', '+b.t.k+')  mine='+b.t.s.join(', '));
  if(!b.ok){console.log('  NOT IN JUSTWATCH');continue;}
  console.log('  jw:'+b.got+' -> '+(b.jw.join(', ')||'(none)'));
  if(b.missing.length)console.log('  MISSING from jw: '+b.missing.join(', '));
  if(b.extra.length)console.log('  EXTRA in jw: '+b.extra.join(', '));
  if(b.unmatched.length)console.log('  unmapped offers: '+b.unmatched.join(' | '));
}
