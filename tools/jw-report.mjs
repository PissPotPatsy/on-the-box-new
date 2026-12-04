import fs from 'fs';
const cache=JSON.parse(fs.readFileSync('tools/jw-spot-results.json','utf8'));
const html=fs.readFileSync('files/index.html','utf8');
const s=html.indexOf('const TITLES = ['),e=html.indexOf('\n];',s);
const TITLES=new Function('return '+html.slice(s+'const TITLES = '.length,e+2))();
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const r=rng(20261202);const idx=TITLES.map((_,i)=>i);
for(let i=idx.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];}
const sample=idx.slice(0,80).sort((a,b)=>a-b).map(i=>TITLES[i]);
const SUB=new Set(['FLATRATE','ADS','FAST','FREE']);
let flagged=0, clean=0;
for(const t of sample){
  const c=cache[t.t]; const lines=[];
  if(!c||c.error){console.log('\n'+t.t+' :: FETCH FAIL');flagged++;continue;}
  const tl=t.t.toLowerCase().replace(/[^a-z0-9]/g,'');
  let best=c.cands.find(cd=>cd.title&&cd.title.toLowerCase().replace(/[^a-z0-9]/g,'')===tl&&(!t.y||cd.year===t.y))||c.cands[0];
  if(!best){console.log('\n'+t.t+' :: NO JW MATCH');flagged++;continue;}
  const subs=[...new Set((best.offers||[]).filter(o=>SUB.has(o.m)).map(o=>o.p))];
  const shop=[...new Set((best.offers||[]).filter(o=>!SUB.has(o.m)).map(o=>o.p))];
  const mineSub=t.s.filter(x=>!x.includes('Store')&&!x.includes('Amazon Video'));
  const mineShop=t.s.filter(x=>x.includes('Store')||x.includes('Amazon Video'));
  const lost=mineSub.filter(m=>!subs.some(s2=>{
    const a=m.toLowerCase(),b=s2.toLowerCase();
    if(a.includes('apple tv'))return b.includes('apple')&&!b.includes('store');
    if(a==='now'||a.includes('sky cinema'))return b.includes('now')||b.includes('sky cinema');
    if(a==='channel 4')return b.includes('channel 4')||b.includes('all 4');
    return b.includes(a.split(' ')[0]);
  }));
  const gained=subs.filter(s2=>!mineSub.some(m=>{
    const a=m.toLowerCase(),b=s2.toLowerCase();
    if(a.includes('apple tv'))return b.includes('apple')&&!b.includes('store');
    if(a==='now'||a.includes('sky cinema'))return b.includes('now')||b.includes('sky cinema');
    if(a==='channel 4')return b.includes('channel 4')||b.includes('all 4');
    return b.includes(a.split(' ')[0]);
  }));
  if(lost.length||gained.length){flagged++;
    console.log('\n'+t.t+' ('+t.y+')  mine=['+t.s.join(', ')+']  jw='+best.title+' '+best.year);
    console.log('   jw subs: '+(subs.join(', ')||'(none)')+'   | shops: '+(shop.join(', ')||'-'));
    if(lost.length)console.log('   >>> CLAIMED BUT NOT ON JW: '+lost.join(', '));
    if(gained.length)console.log('   >>> ON JW BUT NOT LISTED: '+gained.join(', '));
  } else clean++;
}
console.log('\n== clean '+clean+' / flagged '+flagged+' of '+sample.length);
