import fs from 'fs';
const cache=JSON.parse(fs.readFileSync('tools/jw-spot-results.json','utf8'));
const html=fs.readFileSync('files/index.html','utf8');
const s=html.indexOf('const TITLES = ['),e=html.indexOf('\n];',s);
const TITLES=new Function('return '+html.slice(s+'const TITLES = '.length,e+2))();
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const r=rng(20261202);const idx=TITLES.map((_,i)=>i);
for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
const sample=idx.slice(0,267).sort((a,b)=>a-b).map(i=>TITLES[i]);
const SUB=new Set(['FLATRATE','ADS','FAST','FREE']);
function canon(p,m){
  const n=p.toLowerCase().replace(/[^a-z0-9]/g,'');
  const sub=SUB.has(m);
  if(n.includes('bfi'))return 'BFI Player';
  if(n.includes('curzon'))return 'Curzon';
  if(n.includes('paramountplus')||n.includes('paramount'))return 'Paramount+';
  if(n.includes('disneyplus'))return 'Disney+';
  if(n.includes('itv'))return 'ITVX';
  if(n.includes('channel4')||n.includes('all4'))return 'Channel 4';
  if(n.includes('channel5')||n==='5'||n.includes('my5'))return 'Channel 5';
  if(n.includes('bbciplayer'))return 'BBC iPlayer';
  if(n.includes('netflix'))return 'Netflix';
  if(n.includes('hbomax'))return 'HBO Max';
  if(n.includes('nowtvcinema')||n.includes('skycinema'))return 'NOW (Sky Cinema)';
  if(n.includes('nowtv')||n==='now')return 'NOW';
  if(n.includes('skygo'))return null; // Sky subscription app, covered by NOW
  if(n.includes('appletvstore'))return 'Apple TV Store';
  if(n==='appletv'||n==='appletvplus')return 'Apple TV';
  if(n.includes('primevideofree')||n.includes('freewithads'))return 'Prime Video Free';
  if(n.includes('primevideo')||n.includes('amazonprime'))return sub?'Prime Video':'Amazon Video';
  if(n.includes('amazon'))return 'Amazon Video';
  if(n.includes('mubi'))return 'MUBI';
  if(n.includes('crunchyroll'))return 'Crunchyroll';
  if(n.includes('tubi'))return 'Tubi';
  if(n.includes('plex'))return 'Plex';
  if(n.includes('rakuten'))return 'Rakuten TV';
  if(n.includes('pluto'))return 'Pluto TV';
  if(n.includes('youtube'))return 'YouTube';
  return null;
}
const out=[];
for(const t of sample){
  const c=cache[t.t];
  const rec={title:t.t,year:t.y,kind:t.k,mine:t.s};
  if(!c||c.error){rec.err='fetch';out.push(rec);continue;}
  const tl=t.t.toLowerCase().replace(/[^a-z0-9]/g,'');
  const best=c.cands.find(cd=>cd.title&&cd.title.toLowerCase().replace(/[^a-z0-9]/g,'')===tl&&(!t.y||cd.year===t.y))||c.cands[0];
  if(!best){rec.err='nomatch';out.push(rec);continue;}
  rec.jwTitle=best.title+' '+best.year;
  rec.jwSub=[...new Set((best.offers||[]).filter(o=>SUB.has(o.m)).map(o=>canon(o.p,o.m)).filter(Boolean))];
  rec.jwShop=[...new Set((best.offers||[]).filter(o=>!SUB.has(o.m)).map(o=>canon(o.p,o.m)).filter(Boolean))];
  rec.jwRawSub=[...new Set((best.offers||[]).filter(o=>SUB.has(o.m)).map(o=>o.p))];
  const SHOP=new Set(['Amazon Video','Apple TV Store']);
  const clean=v=>v.replace(' (from 6 Dec)','').replace('NOW (Sky Cinema)','NOW');
  const subSet=rec.jwSub.map(clean), shopSet=rec.jwShop.map(clean);
  rec.lost=(rec.mine||[]).filter(m=>{
    const c=clean(m);
    if(SHOP.has(c)) return !shopSet.includes(c);
    if(c==='Rakuten TV') return !subSet.includes(c)&&!shopSet.includes(c);
    return !subSet.includes(c);
  });
  rec.gained=rec.jwSub.filter(x=>!rec.mine.map(y=>y.replace(' (from 6 Dec)','').replace('NOW (Sky Cinema)','NOW')).includes(x));
  out.push(rec);
}
fs.writeFileSync('tools/jw-report.json',JSON.stringify(out,null,1));
console.log('clean:',out.filter(o=>o.lost&&!o.lost.length&&!o.gained.length).length,'/',out.length);
console.log('\n### LOST (we claim, JW has no subscription):');
for(const o of out) if(o.lost&&o.lost.length) console.log(`- ${o.title} (${o.year}) mine=[${o.mine}] lost=[${o.lost}] jwSub=[${o.jwSub}] jwShop=[${o.jwShop}]`);
console.log('\n### GAINED (JW has sub we do not list):');
for(const o of out) if(o.gained&&o.gained.length) console.log(`- ${o.title} (${o.year}) mine=[${o.mine}] gained=[${o.gained}]`);
