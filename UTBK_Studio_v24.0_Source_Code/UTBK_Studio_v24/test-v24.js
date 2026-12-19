const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const attrs={},els={'study-confirm12':{innerHTML:''},app:{},nav:{},toast:{classList:{add(){},remove(){}}},'theme-switch12':{setAttribute(k,v){attrs[k]=v}}};
const store={},events={};
const ctx=vm.createContext({console,assert,els,attrs,document:{getElementById:id=>els[id],body:{classList:{toggle(){}}},addEventListener(n,fn){events[n]=fn}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},window:{scrollTo(){}},setInterval(){},setTimeout(){},clearTimeout(){},confirm:()=>{throw Error('Native confirmation blocked')}});
Object.defineProperty(ctx,'top',{value:{},writable:false});
const files=['bank.js','generator.js','advanced.js','mass-bank.js','quality-cases.js','curriculum.js','bank18-data.js','bank18.js','bank19-data.js','bank19.js','academic20-data.js','bank20.js','editorial24.js','bank24.js','app.js','more-cards.js','experience.js','quality.js','snapshot.js','adaptive.js','account.js','curated16.js','upgrade16.js','reference-items17.js','reference17.js','engine20.js','engine24.js'];
vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
vm.runInContext(`
assert.equal(bank.length,10000);assert.equal(audit24.passed,10000,JSON.stringify(audit24.issues));assert.equal(audit24.optionReasons,50000);
assert.equal(audit24.direct,180);assert.equal(audit24.directDaily,130);assert.equal(audit24.directSim,50);
assert.equal(training24.length,9000);assert.equal(reserved24.size,1000);
assert.equal(new Set(bank.map(q=>q.code16)).size,10000);assert.equal(new Set(bank.map(signature)).size,10000);
assert.equal(qualityAudit9.passed,10000,JSON.stringify(qualityAudit9.issues.slice(0,5)));
for(const q of bank){const r=review20(q);assert(r.ok&&r.expected===q.a,q.code16);const wrong={...q,a:(q.a+1)%5};assert.notEqual(review20(wrong).expected,wrong.a);const rev={...q,o:q.o.slice().reverse(),a:4-q.a};assert.equal(review20(rev).expected,rev.a);assert(q.o.every(o=>q.why[o]));assert.equal(new Set(Object.values(q.why)).size,5)}
const dailyS=new Set(training24.map(signature)),reserveS=new Set();
for(const sub of ['PPU','PBM']){
 assert.equal(training24.filter(q=>q.s===sub).length,4500);assert.equal(paperBank24[sub].length,25);
 for(const p of paperBank24[sub]){assert.equal(p.items.length,20);for(const q of p.items){assert(q.simulation24);assert(!dailyS.has(signature(q)));assert(!reserveS.has(signature(q)));reserveS.add(signature(q))}
  const groups=new Set(p.items.filter(q=>q.group).map(q=>q.group));assert.equal(groups.size,sub==='PPU'?3:4);for(const g of groups){const idx=p.items.map((q,i)=>q.group===g?i:-1).filter(i=>i!==-1);assert.equal(idx.length,5);assert(idx.every((x,i)=>x===idx[0]+i));}
 }
 for(const t of curriculumTopics[sub])assert(training24.some(q=>q.s===sub&&q.t===t),sub+' '+t);
 for(const l of LEVELS)for(const t of availableTopics(sub,l,'bank')){const want=training24.filter(q=>q.s===sub&&q.t===t&&q.level===l).length;if(!want)continue;const qs=tierSession(sub,5,t,'bank',l).qs;assert.equal(qs.length,Math.min(5,want));assert(qs.every(q=>!isReserve24(q)&&q.s===sub&&q.t===t&&q.level===l));}
 openPaper24(sub);assert(session.official&&session.paper24);assert.equal(session.qs.length,20);assert(session.qs.every(isReserve24));assert.equal(session.limit,sub==='PPU'?900:1500);const id=session.paper24;choose(current().a);finish(true);assert.equal(session.summary.paper24,id);assert(validateSnapshot12(snapshot12()));assert(choosePaper24(sub).id!==id);
}
assert.equal(reserveS.size,1000);
for(const s of ['PPU','PBM','Campuran'])for(const n of [5,10,20,30,40])for(const src of ['bank','generator']){const qs=tierSession(s,n,'Semua materi',src).qs;assert.equal(qs.length,n);assert(qs.every(q=>!isReserve24(q)));assert.equal(new Set(qs.map(signature)).size,n);}
for(let i=0;i<250;i++){const p=freshGroup18(i%2?'PPU':'PBM');assert.equal(p.length,5);assert(p.every(q=>!isReserve24(q)&&review20(q).expected===q.a));}
for(const s of ['PPU','PBM']){startAdaptive12(s,10);assert(session.qs.every(q=>!isReserve24(q)));choose(current().a);check();jump(1);assert(!isReserve24(current()));finish(true);reviewStart16(s+' · '+(s==='PPU'?'Bahasa hipotetis':'Kalimat efektif'));assert(session.qs.every(q=>!isReserve24(q)));finish(true);}
editorialSession16('Campuran');assert(session.qs.every(q=>!isReserve24(q)));finish(true);
startCore19('Campuran');assert(session.qs.every(q=>q.editorial19&&!isReserve24(q)));finish(true);
const r=paperBank24.PPU[0].items[0];auditedArchive20([r],'Arsip');assert(session.qs.every(q=>!isReserve24(q)));finish(true);
for(const p of ['dashboard','practice','papers24','reference17','editorial16','quality','analytics','account','review16','rules','saved']){go(p);assert($('app').innerHTML.length>150,p);}
go('quality');els['review-id20']={value:String(choosePaper24('PPU').items[0].id)};els['review-detail20']={innerHTML:''};lookupReview20();assert(els['review-detail20'].innerHTML.includes('dicadangkan'));
els['review-id20'].value=String(training24[0].id);lookupReview20();assert(els['review-detail20'].innerHTML.includes('Dasar pemeriksaan'));
const snap=JSON.parse(JSON.stringify(snapshot12()));assert(validateSnapshot12(snap));assert(!validateSnapshot12({...snap,paperOpened24:['invalid']}));applySnapshot12(snap);assert.equal(records.length,snap.history.length);
console.log(JSON.stringify({before24,audit24,structural:qualityAudit9.passed,levels:Object.fromEntries(['PPU','PBM'].map(s=>[s,Object.fromEntries(LEVELS.map(l=>[l,bank.filter(q=>q.s===s&&q.level===l).length]))])),papers:Object.fromEntries(['PPU','PBM'].map(s=>[s,paperBank24[s].map(p=>({id:p.id,items:p.items.map(q=>q.id)}))]))}));
console.log('PASS: 10,000 keys and reversed options, 50,000 reasons, 50 fixed papers, no reserve leakage, all topics/levels, 1,250 generated questions, adaptive/review/core/archive/page/audit/backup.');
`,ctx);
