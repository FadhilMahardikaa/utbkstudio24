const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const attrs={},els={'study-confirm12':{innerHTML:''},app:{},nav:{},toast:{classList:{add(){},remove(){}}},'theme-switch12':{setAttribute(k,v){attrs[k]=v}}};
const store={},events={};
const ctx=vm.createContext({console,assert,els,attrs,document:{getElementById:id=>els[id],body:{classList:{toggle(){}}},addEventListener(n,fn){events[n]=fn}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},window:{scrollTo(){}},setInterval(){},setTimeout(){},clearTimeout(){},confirm:()=>{throw Error('Native confirmation blocked')}});
Object.defineProperty(ctx,'top',{value:{},writable:false});
const files=['bank.js','generator.js','advanced.js','mass-bank.js','quality-cases.js','curriculum.js','app.js','more-cards.js','experience.js','quality.js','snapshot.js','adaptive.js','account.js','curated16.js','upgrade16.js','reference-items17.js','reference17.js'];
vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
vm.runInContext(`
assert.equal(bank.length,10000);assert.equal(REF_ITEMS17.length,24);assert.equal(REF_HYP17.length,120);
assert.equal(new Set(REF_ALL17.map(signature)).size,144);
for(const q of REF_ALL17){
 assert(AD_KEYS.includes(q.s+' · '+q.t),q.t);
 assert.equal(new Set(q.o.map(optNorm9)).size,5,q.q);
 assert.equal(new Set(Object.values(q.why)).size,5,q.q);
 assert(q.o.every(o=>q.why[o]));assert(LEVELS.includes(q.level));assert(q.steps.length>=2);
}
for(const p of ['reference17','dashboard','practice','quality','personal','account']){go(p);assert($('app').innerHTML.length>150,p)}
go('reference17');assert($('app').innerHTML.includes('115 nomor'));assert($('app').innerHTML.includes('133 nomor'));
assert(availableTopics('PPU','Mudah','bank').includes('Bahasa hipotetis'));
for(const sub of ['PPU','PBM','Campuran'])for(const lvl of LEVELS.concat('Campuran')){
 const set=tierSession(sub,10,'Semua materi','bank',lvl).qs;assert.equal(set.length,10);assert.equal(new Set(set.map(signature)).size,10);assert(set.every(q=>(sub==='Campuran'||q.s===sub)&&(lvl==='Campuran'||q.level===lvl)));
}
for(const lvl of LEVELS){const set=tierSession('PPU',40,'Bahasa hipotetis','generator',lvl).qs;assert.equal(set.length,40);assert(set.every(q=>q.t==='Bahasa hipotetis'&&q.level===lvl))}
for(const s of ['PPU','PBM']){
 for(let i=0;i<4;i++){const set=buildSimulation16(s);assert.equal(set.length,20);assert.equal(new Set(set.map(signature)).size,20);assert(set.every(q=>q.s===s));assert(set.filter(q=>q.reference17&&q.group).length>=4);if(s==='PPU')assert(set.some(q=>q.t==='Bahasa hipotetis'));for(const g of new Set(set.filter(q=>q.group).map(q=>q.group))){const ix=set.map((q,i)=>q.group===g?i:-1).filter(i=>i>=0);assert(ix.every((n,i)=>n===ix[0]+i))}}
 simulation8(s);assert.equal(session.limit,s==='PPU'?900:1500);choose(current().a);finish(true);assert(validateSnapshot12(snapshot12()));
}
go('reference17');startRef17('PPU','hipotetis');assert.equal(session.qs.length,10);choose(current().a);check();assert($('app').innerHTML.includes('Analisis seluruh pilihan'));finish(true);assert(validateSnapshot12(snapshot12()));assert(review16().some(r=>r.topic==='Bahasa hipotetis'&&r.n));
go('reference17');startRef17('PBM','paket');assert.equal(session.qs.length,4);assert(session.qs.every(q=>q.reference17));finish(true);
console.log('PASS: 10,000 legacy IDs, 24 new editorial items and 120 hypothetical items, all levels, reference sessions, contiguous reading blocks, time limits, feedback and snapshot compatibility');
`,ctx);
