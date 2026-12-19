/* Hybrid catalogue: direct authorship is explicit, distinct from generated items.
   Reserve full passage blocks before daily indexes are built. */
const before24=stats19(bank);
const authored24Ids=new Set();
for(const sub of ['PPU','PBM']){
 const rows=editorial24.filter(x=>x[0]===sub),available=packIndex8[sub].filter(p=>!p[0].editorial19);
 // Spread replacements through generator families instead of deleting whole topics.
 rows.forEach((row,i)=>{
  const [,theme,structure,lines,tasks]=row,index=editorialCriteria20[sub].length,pack=available[Math.floor((i+.5)*available.length/rows.length)];
  if(tasks.length!==5||pack[0].editorial19)throw Error('Invalid original pack');
  editorialCriteria20[sub].push(tasks.map(t=>[t[3],t[7]]));
  const p=passage18(lines);
  pack.forEach((old,k)=>{
   const [topic,level,stem,answer,distractors,reasons,rule,proof]=tasks[k];
   const q=question19(sub,topic,level,p,stem,[answer,...distractors].map((o,i)=>[o,reasons[i]]),rule,[proof,reasons[0],'Bandingkan tiap opsi: pertahankan makna, rujukan, batas klaim, dan kaidah yang diminta.']);
   const id=old.id;
   Object.assign(old,{...q,id,group:sub+'-ed19-'+index,theme,pattern18:sub+'-editorial-'+index+'-'+k,editorial19:true,structure19:structure,authored24:true});
   if(!applyReview20(old,false))throw Error('Editorial key rejected: '+id);
   old.code16='B24-'+id;authored24Ids.add(id);
  });
 });
}
// Audit key criteria for every currently active item, not stale v20 statistics.
const audit24={total:bank.length,passed:0,issues:[],methods:{},direct:0,generated:0,simulation:0,learning:0,optionReasons:0};
for(const q of bank){
 const check=review20(q);
 const ok=check.ok&&check.expected===q.a&&q.o.length===5&&q.o.every(o=>typeof q.why?.[o]==='string'&&q.why[o].trim())&&new Set(Object.values(q.why)).size===5;
 if(!ok){audit24.issues.push({id:q.id,issue:check.issue||'Kunci atau penjelasan tidak lengkap',stem:q.q,reasons:q.why});continue}
 q.origin24=q.editorial19?'editorial':'generator';
 q.review20={method:check.method,proof:check.proof,evidence:check.evidence,verdicts:Object.fromEntries(q.o.map((o,i)=>[o,check.valid[i]]))};
 audit24.passed++;audit24.methods[check.method]=(audit24.methods[check.method]||0)+1;audit24.optionReasons+=5;
 if(q.editorial19)audit24.direct++;else audit24.generated++;
}
if(audit24.issues.length)throw Error('Catalogue audit failed: '+JSON.stringify(audit24.issues.slice(0,4)));
const hash24=x=>{let h=2166136261;for(let i=0;i<x.length;i++)h=Math.imul(h^x.charCodeAt(i),16777619);return h>>>0};
const stable24=arr=>arr.slice().sort((a,b)=>hash24(String(a[0]?.id??a.id))-hash24(String(b[0]?.id??b.id)));
const fpCache24=new WeakMap();
const fp24=q=>{let k=fpCache24.get(q);if(!k){k=q.s+'|'+norm20(q.q).toLowerCase()+'|'+q.o.map(o=>norm20(o).toLowerCase()).sort().join('|');fpCache24.set(q,k)}return k};
const frequency24=new Map();for(const q of bank){const k=fp24(q);frequency24.set(k,(frequency24.get(k)||0)+1)}
const paperBank24={PPU:[],PBM:[]},reserved24=new Set(),reservedPassages24=new Set();
for(const sub of ['PPU','PBM']){
 const packs=stable24(packIndex8[sub]),direct=packs.filter(p=>p[0].editorial19),gen=packs.filter(p=>!p[0].editorial19),singles=stable24(bank.filter(q=>q.s===sub&&!q.group));
 const usedGroups=new Set(),usedFP=new Set(),usedThemes=new Map(),usedFamily=new Map();
 for(let paper=0;paper<25;paper++){
  const items=[],themeSet=new Set(),familySet=new Set(),patternSet=new Set(),topics=new Map(),levelCount={Mudah:0,Sedang:0,Sulit:0};
  const add=p=>{for(const q of p){items.push(q);usedFP.add(fp24(q));reserved24.add(q.id);patternSet.add(q.pattern18);topics.set(q.t,(topics.get(q.t)||0)+1);levelCount[q.level]++}
   if(p[0].group){usedGroups.add(p[0].group);reservedPassages24.add(p[0].p);const family=p[0].group.split('-')[1];themeSet.add(p[0].theme);familySet.add(family);usedThemes.set(p[0].theme,(usedThemes.get(p[0].theme)||0)+1);usedFamily.set(family,(usedFamily.get(family)||0)+1)}};
  const pickPack=pool=>{
   let best=null,bs=-Infinity;
   for(const p of pool){if(usedGroups.has(p[0].group)||p.some(q=>reserved24.has(q.id)))continue;
    const family=p[0].group.split('-')[1],v=p.reduce((sum,q)=>sum+(usedFP.has(fp24(q))?-4:3)+(frequency24.get(fp24(q))===1?4:-2)-(patternSet.has(q.pattern18)?2:0)-(topics.get(q.t)||0)-Number(q.level==='Sulit'&&levelCount.Sulit>=8)*2,0)
      - (themeSet.has(p[0].theme)?5:0)-(familySet.has(family)?24:0)-(usedThemes.get(p[0].theme)||0)*.1-(usedFamily.get(family)||0)*.5;
    if(v>bs){best=p;bs=v}
   }return best;
  };
  // Five complete editorial sets per subtest are held out; other papers select generated blocks.
  if(paper<5){const p=pickPack(direct);if(p)add(p)}
  const nBlocks=sub==='PPU'?3:4;
  while(items.length<nBlocks*5){const p=pickPack(gen);if(!p)throw Error('Insufficient reservation packs');add(p)}
  if(sub==='PPU'){
   const oneHyp=singles.filter(q=>q.t==='Bahasa hipotetis'&&!reserved24.has(q.id));
   oneHyp.sort((a,b)=>Number(frequency24.get(fp24(a))!==1)-Number(frequency24.get(fp24(b))!==1)||Number(usedFP.has(fp24(a)))-Number(usedFP.has(fp24(b))));
   add([oneHyp[0]]);
   while(items.length<20){
    let pool=singles.filter(q=>q.t!=='Bahasa hipotetis'&&!reserved24.has(q.id));
    pool.sort((a,b)=>Number(frequency24.get(fp24(a))!==1)-Number(frequency24.get(fp24(b))!==1)||Number(usedFP.has(fp24(a)))-Number(usedFP.has(fp24(b)))||(topics.get(a.t)||0)-(topics.get(b.t)||0)||Number(b.level==='Mudah')-Number(a.level==='Mudah'));
    if(!pool.length)throw Error('Insufficient standalone items');add([pool[0]]);
   }
  }
  if(items.length!==20)throw Error('Paper must have twenty questions');
  paperBank24[sub].push({id:sub+'-'+String(paper+1).padStart(2,'0'),sub,items});
 }
}
if(reserved24.size!==1000)throw Error('Reservation must contain exactly 1000 unique questions');
const daily24=q=>!(q.id&&reserved24.has(q.id))&&!reservedPassages24.has(q.p)&&!q.simulation24;
const training24=bank.filter(daily24);
for(const q of bank)q.simulation24=reserved24.has(q.id);
audit24.simulation=reserved24.size;audit24.learning=training24.length;
audit24.directDaily=training24.filter(q=>q.editorial19).length;
audit24.directSim=audit24.direct-audit24.directDaily;
audit24.generatorDaily=training24.length-audit24.directDaily;
audit24.distinct=stats19(bank).distinct;audit24.cues=stats19(bank).cue;
const learningForms24=new Set(training24.map(fp24));audit24.similarFormSim=bank.filter(q=>q.simulation24&&learningForms24.has(fp24(q))).length;
bankIndex.clear();
for(const q of training24)for(const t of ['*',q.t]){const k=q.s+'|'+q.level+'|'+t;const list=bankIndex.get(k)||[];list.push(q);bankIndex.set(k,list)}
for(const s of ['PPU','PBM'])for(const l of LEVELS)levelTopicMap[s][l]=[...new Set(training24.filter(q=>q.s===s&&q.level===l).map(q=>q.t))];
const trainingPacks24=Object.fromEntries(['PPU','PBM'].map(s=>[s,packIndex8[s].filter(p=>p.every(daily24))]));
