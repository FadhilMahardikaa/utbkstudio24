const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const attrs={},els={'study-confirm12':{innerHTML:''},app:{},nav:{},toast:{classList:{add(){},remove(){}}},'theme-switch12':{setAttribute(k,v){attrs[k]=v}}};
const store={},events={};
const ctx=vm.createContext({console,assert,els,attrs,document:{getElementById:id=>els[id],body:{classList:{toggle(){}}},addEventListener(n,fn){events[n]=fn}},localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v,removeItem:k=>delete store[k]},window:{scrollTo(){}},setInterval(){},setTimeout(){},clearTimeout(){},confirm:()=>{throw Error('Native confirmation blocked')}});
Object.defineProperty(ctx,'top',{value:{},writable:false});
const files=['bank.js','generator.js','advanced.js','mass-bank.js','quality-cases.js','curriculum.js','app.js','more-cards.js','experience.js','quality.js','snapshot.js','adaptive.js','account.js','curated16.js','upgrade16.js'];
vm.runInContext(files.map(f=>fs.readFileSync(f,'utf8')).join('\n'),ctx);
vm.runInContext(`
assert.equal(bank.length,10000);assert.equal(allCurated16.length,36);assert.equal(CURATED16.length,12);
assert.equal(new Set(allCurated16.map(q=>q.code16)).size,36);
for(const p of CURATED16){assert.equal(p.length,3);assert.equal(new Set(p.map(q=>q.p)).size,1);for(const q of p){assert(AD_KEYS.includes(q.s+' · '+q.t));assert(LEVELS.includes(q.level));assert.equal(new Set(q.o.map(q.s==="PBM"?optNorm9:norm9)).size,5,JSON.stringify(q));assert.equal(new Set(Object.values(q.why)).size,5,JSON.stringify(q));assert(q.why[q.o[q.a]]);assert(q.steps.length>=2);assert(q.curated16)}}
getAudit16();console.log('Audit extended:',JSON.stringify({...auditResult16,issues:auditResult16.issues.slice(0,8)}));
for(const p of ['editorial16','review16','practice','analytics','personal','quality','account','dashboard']){go(p);assert($('app').innerHTML.length>150,p);}
go('editorial16');editorialSession16('Campuran');assert.equal(session.qs.length,6);assert(session.qs.every(q=>q.curated16));
confidence16('ragu');const q=current();choose(q.a);check();assert.equal(session.confidence16[0],'ragu');assert($('app').innerHTML.includes('Analisis seluruh pilihan'));moveNext();confidence16('yakin');choose((current().a+1)%5);check();finish();resolveStudy12(true);
assert.equal(session.summary.timing16.length,6);assert.equal(session.summary.attempts12[0].confidence16,'ragu');assert.equal(session.summary.attempts12[1].confidence16,'yakin');assert.equal(session.summary.attempts12[0].code16,q.code16);assert(validateSnapshot12(snapshot12()));assert($('app').innerHTML.includes('Analisis waktu per soal'));
let rows=review16(Date.now()+2*86400000);assert(rows.some(r=>r.ready&&r.ragu===1));assert(rows.some(r=>r.overconf===1));go('review16');assert($('app').innerHTML.includes('Jadwal per topik'));
reviewStart16(rows.find(r=>r.n).key);assert.equal(session.qs.length,3);assert(session.review16);finish(true);
for(const sub of ['PPU','PBM']){
 for(let i=0;i<3;i++){let qs=buildSimulation16(sub);assert.equal(qs.length,20);assert.equal(new Set(qs.map(signature)).size,20);assert(qs.every(q=>q.s===sub));assert.equal(qs.filter(q=>q.curated16).length,6);for(const g of new Set(qs.filter(q=>q.group).map(q=>q.group))){const ix=qs.map((q,i)=>q.group===g?i:-1).filter(i=>i>=0);assert(ix.every((n,i)=>n===ix[0]+i));}}
 simulation8(sub);assert.equal(session.limit,sub==='PPU'?900:1500);assert(!$('app').innerHTML.includes('Analisis seluruh pilihan'));choose(current().a);jump(1);choose(current().a);session.start=Date.now()-session.limit*1000-1;tickClock();assert(session.finished);assert.equal(session.summary.answered,2);assert(session.summary.simulation16);assert.equal(session.summary.timing16.length,20);assert($('app').innerHTML.includes('Evaluasi kesiapan latihan'));
}
assert(readiness16().every(r=>r.n===1&&r.status==='Data belum cukup'));
const backup=JSON.parse(JSON.stringify(snapshot12()));assert(validateSnapshot12(backup));let bad=JSON.parse(JSON.stringify(backup));bad.history[0].timing16[0][0]=-1;assert(!validateSnapshot12(bad));applySnapshot12(backup);assert.equal(records.length,backup.history.length);assert(readiness16().every(r=>r.n===1));assert(review16().some(r=>r.n));
go('analytics');clearData();resolveStudy12(true);assert.equal(records.length,0);assert(readiness16().every(r=>r.n===0));assert(review16().every(r=>r.n===0));toggleTheme();assert.equal(theme,'light');assert.equal(attrs['aria-pressed'],'true');toggleTheme();assert.equal(theme,'dark');
console.log('V16 tests passed: original 36 items, all pages, confidence, timings, review scheduling, 20-item timed simulations, restore compatibility and reset.');
`,ctx);
