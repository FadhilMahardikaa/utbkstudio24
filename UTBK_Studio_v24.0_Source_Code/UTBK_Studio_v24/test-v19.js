const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const attrs={},els={'study-confirm12':{innerHTML:''},app:{},nav:{},toast:{classList:{add(){},remove(){}}},'theme-switch12':{setAttribute(k,v){attrs[k]=v}}};
const store={},events={};
const ctx=vm.createContext({console,assert,els,attrs,document:{getElementById:id=>els[id],body:{classList:{toggle(){}}},addEventListener(n,fn){events[n]=fn}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},window:{scrollTo(){}},setInterval(){},setTimeout(){},clearTimeout(){},confirm:()=>{throw Error('Native confirmation blocked')}});
Object.defineProperty(ctx,'top',{value:{},writable:false});
const files=['bank.js','generator.js','advanced.js','mass-bank.js','quality-cases.js','curriculum.js','bank18-data.js','bank18.js','bank19-data.js','bank19.js','app.js','more-cards.js','experience.js','quality.js','snapshot.js','adaptive.js','account.js','curated16.js','upgrade16.js','reference-items17.js','reference17.js','engine19.js'];
vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
vm.runInContext(`
assert.equal(bank.length,10000);
assert.equal(audit19.issues.length,0,JSON.stringify(audit19.issues.slice(0,5)));assert.equal(audit19.structural,10000);assert(audit19.ruleChecked>3000);assert.equal(audit19.editorial,60);assert(after19.distinct>baseline19.distinct);assert(after19.cue<baseline19.cue/10);console.log(JSON.stringify({baseline19,after19,audit19}));
assert.equal(CASES18.length,80);
assert.equal(new Set(bank.map(signature)).size,10000);
assert.equal(new Set(bank.map(q=>q.code16)).size,10000);
assert(bank.every(q=>q.bankVersion===19&&q.code16==='B19-'+q.id));
assert.equal(qualityAudit9.passed,10000,JSON.stringify(qualityAudit9.issues.slice(0,10)));
assert.equal(qualityAudit9.reasonCount,50000);
assert.equal(new Set(AD_KEYS).size,AD_KEYS.length);
for(const q of bank){
 assert.equal(q.o.length,5);assert.equal(new Set(q.o.map(optNorm9)).size,5);assert(q.o.every(o=>q.why[o]));assert.equal(new Set(Object.values(q.why)).size,5);assert(q.steps.length>=2);assert(q.a>=0&&q.a<5);
}
for(const sub of ['PPU','PBM']){
 assert.equal(bank.filter(q=>q.s===sub).length,5000);
 for(const t of curriculumTopics[sub])assert(bank.some(q=>q.s===sub&&q.t===t),sub+' '+t);
 assert.equal(packIndex8[sub].length,sub==='PPU'?800:1000);
 assert.equal(new Set(packIndex8[sub].map(p=>p[0].p)).size,packIndex8[sub].length);
 for(const p of packIndex8[sub]){assert.equal(p.length,5);assert(p.every(q=>q.bankVersion===19&&q.s===sub&&q.group===p[0].group&&q.p===p[0].p));assert.equal(new Set(p.map(q=>q.q)).size,5);}
 for(const level of LEVELS)for(const topic of availableTopics(sub,level,'bank')){
   const qs=tierSession(sub,5,topic,'bank',level).qs;assert.equal(qs.length,Math.min(5,bank.filter(q=>q.s===sub&&q.t===topic&&q.level===level).length),sub+' '+topic+' '+level);assert(qs.every(q=>q.s===sub&&q.level===level&&q.t===topic&&q.bankVersion===19));
 }
 for(let i=0;i<5;i++){
   let qs=buildSimulation16(sub);assert.equal(qs.length,20);assert.equal(new Set(qs.map(signature)).size,20);assert(qs.every(q=>q.s===sub&&q.bankVersion===19&&q.code16.startsWith('B19-')));assert.equal(qs.filter(q=>q.group).length,sub==='PPU'?15:20);if(sub==='PPU')assert.equal(qs.filter(q=>q.t==='Bahasa hipotetis').length,1);
   for(const group of new Set(qs.filter(q=>q.group).map(q=>q.group))){const ix=qs.map((q,i)=>q.group===group?i:-1).filter(i=>i>=0);assert.equal(ix.length,5);assert(ix.every((x,i)=>x===ix[0]+i))}
 }
 simulation8(sub);assert.equal(session.limit,sub==='PPU'?900:1500);choose(current().a);finish(true);assert(validateSnapshot12(snapshot12()));assert(session.summary.attempts12[0].qid===null&&session.summary.attempts12[0].code16.startsWith('B19-'));
}
assert.equal(bank.filter(q=>q.t==='Bahasa hipotetis').length,400);
for(const sub of ['PPU','PBM','Campuran'])for(const n of [5,10,20,30,40]){
 const qs=tierSession(sub,n,'Semua materi','generator').qs;assert.equal(qs.length,n);assert.equal(new Set(qs.map(signature)).size,n);assert(qs.every(q=>q.bankVersion===19));
}
for(let i=0;i<120;i++){const p=freshGroup18(i%2?'PPU':'PBM');assert.equal(p.length,5);assert(p.every(q=>q.bankVersion===19&&q.code16.startsWith('G19-')&&q.o.every(o=>q.why[o])))}
for(const sub of ['PPU','PBM']){startAdaptive12(sub,10);assert.equal(session.qs.length,10);assert(session.qs.every(q=>q.bankVersion===19));choose(current().a);check();assert($('app').innerHTML.includes('Analisis seluruh pilihan'));finish(true)}
reviewStart16('PPU · Bahasa hipotetis');assert.equal(session.qs.length,3);assert(session.qs.every(q=>q.bankVersion===19&&q.t==='Bahasa hipotetis'));finish(true);
editorialSession16('Campuran');assert.equal(session.qs.length,10);assert(session.qs.every(q=>q.bankVersion===19));finish(true);
startCore19('Campuran');assert.equal(session.qs.length,10);assert(session.qs.every(q=>q.editorial19));choose(current().a);check();assert($('app').innerHTML.includes('Status pemeriksaan'));finish(true);
for(const page of ['reference17','practice','dashboard','editorial16','quality','analytics','account','review16','rules']){go(page);assert($('app').innerHTML.length>150,page)}
const backup=JSON.parse(JSON.stringify(snapshot12()));assert(validateSnapshot12(backup));applySnapshot12(backup);assert.equal(records.length,backup.history.length);
console.log('PASS v19: all 10,000 active, unique, 50,000 option explanations; 1,800 five-item passages; all topics, levels, both simulation types, filtered and generated sessions, adaptive, review, backup.');
console.log(JSON.stringify(BANK_STATS18));
`,ctx);
