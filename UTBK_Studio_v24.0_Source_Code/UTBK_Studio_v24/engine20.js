/* v20 routing, generation and catalogue-specific review. Historical snapshots remain readable. */
const BANK_STATS18={total:bank.length,PPU:5000,PBM:5000,sets:packIndex8.PPU.length+packIndex8.PBM.length,scenarios:CASES18.length,forms:new Set(bank.map(q=>q.pattern18)).size,levels:Object.fromEntries(['PPU','PBM'].map(s=>[s,Object.fromEntries(LEVELS.map(l=>[l,bank.filter(q=>q.s===s&&q.level===l).length]))]))};
REF_WEIGHTS17.PPU['Pola kalimat']=4;
for(const [key,qs] of adPool)adPool.set(key,qs.filter(q=>q.bankVersion===20&&daily24(q)));
const id18=q=>q.code16||q.id;
const recentKeys18=()=>new Set(records.slice(0,60).flatMap(h=>(h.attempts12||[]).map(a=>a.code16||a.qid)));
function freshGroup18(s){
 const ci=Math.floor(Math.random()*CASES18.length),v=25+Math.floor(Math.random()*400),c=makeScenario18(ci,v),i=ci*37+v;
 const forms=s==='PPU'?[...chooseCycle18(ppuEasy18,1,i),...chooseCycle18(ppuMed18,2,i),...chooseCycle18(ppuHard18,2,i+v)]:[...chooseCycle18(pbmEasy18,i%2?2:1,i),...chooseCycle18(pbmMed18,i%2?1:2,i+ci),...chooseCycle18(pbmHard18,2,i+v)];
 const p=s==='PPU'?passage18(c.s):draftPBM18(c,forms.includes(14));
 const generated=forms.map(k=>({... (s==='PPU'?makePPU18(c,k,p):makePBM18(c,k,p)),bankVersion:20,code16:'G20-'+s+'-'+ci+'-'+v+'-'+k,group:s+'-g20c'+ci+'-'+v,theme:c.theme,pattern18:s+'-bacaan-'+k}));
 if(generated.every(q=>{const code=q.code16;const ok=applyReview20(q,false);q.code16=code;return ok;}))return generated;
 return pick(trainingPacks24[s].filter(p=>p.every(q=>q.review20&&!flagged16(q)))).map(q=>({...q}));
}
tierCandidate=function(s,l,t=null){
 const pool=massPool(s,l,t).filter(q=>!flagged16(q));return pool.length?shuffleQuestion(pick(pool)):null;
};
function selectBank18(sub,n,topic='Semua materi',source='generator',difficulty='Campuran',simulation=false){
 const recent=recentKeys18();let sigRecent=new Set(read('recent-questions-v20',read('recent-questions-v19',[])));const recentFP=new Set(read('recent-forms-v20',read('recent-forms-v19',[])));const seen=new Set(),result=[],subs=sub==='Campuran'?['PPU','PBM']:[sub];
 for(let si=0;si<subs.length;si++){
  const s=subs[si],target=Math.floor(n/subs.length)+(si<n%subs.length?1:0);if(!target)continue;
  const chosen=[],blocks=[],topics={},levels={},usedGroups=new Set(),usedCases=new Set(),usedThemes=new Set(),usedFingerprints=new Set(),usedPatterns=new Map();
  const eligible=q=>q.bankVersion===20&&q.review20&&daily24(q)&&q.s===s&&(topic==='Semua materi'||q.t===topic)&&(difficulty==='Campuran'||q.level===difficulty)&&!flagged16(q)&&!seen.has(signature(q));
  const pool=training24.filter(eligible),fresh=q=>!recent.has(id18(q))&&!sigRecent.has(signature(q));
  function score(q){return (fresh(q)?15:0)+(REF_WEIGHTS17[s][q.t]||2)/(1+(topics[q.t]||0)*1.5)+(difficulty==='Campuran'?Math.max(0,target/3-(levels[q.level]||0))*.6:0)-(lengthCue16(q)?1:0)+(q.theme&&!usedThemes.has(q.theme)?1:0)+(q.editorial19?9:0)-(usedFingerprints.has(fp19(q))?40:0)-(recentFP.has(fp19(q))?3:0)-(usedPatterns.get(q.pattern18)||0)*1.5}
  function add(p){const qs=p.map(shuffleQuestion);blocks.push(qs);for(const q of qs){seen.add(signature(q));usedFingerprints.add(fp19(q));usedPatterns.set(q.pattern18,(usedPatterns.get(q.pattern18)||0)+1);chosen.push(q);topics[q.t]=(topics[q.t]||0)+1;levels[q.level]=(levels[q.level]||0)+1;if(q.group){usedGroups.add(q.group);usedCases.add(q.group.split('-')[1].replace(/^g20/,'b18'));}if(q.theme)usedThemes.add(q.theme)}}
  if(topic==='Semua materi'&&difficulty==='Campuran'){
   // PPU includes short lexical/hypothetical tasks; PBM favors complete passage groups.
   const readingTarget=s==='PBM'?target:target>=20?target-5:target>=8?target-2:target;
   while(chosen.length+3<=readingTarget){
    const size=Math.min(5,readingTarget-chosen.length);
    let candidates=[...trainingPacks24[s].filter(p=>p[0].editorial19),...mix(trainingPacks24[s]).slice(0,100)].filter(p=>!usedGroups.has(p[0].group)&&!usedCases.has(p[0].group.split('-')[1])&&p.every(eligible));
    if(!simulation&&source==='generator'&&Math.random()<.30){for(let i=0;i<8;i++){const p=freshGroup18(s);if(p.every(eligible)&&p.every(fresh)&&!usedCases.has(p[0].group.split('-')[1].replace(/^g20/,'b18')))candidates.unshift(p)}}
    if(!candidates.length)candidates=trainingPacks24[s].filter(p=>!usedGroups.has(p[0].group)&&p.every(eligible));
    if(!candidates.length)break;
    let best=null,bestValue=-Infinity;for(const p of candidates){const value=p.reduce((a,q)=>a+score(q),0)/p.length+Math.random()*2;if(value>bestValue){best=p;bestValue=value}}
    if(!best)break;
    add(best.slice(0,size));
   }
   if(s==='PPU'&&target>=8&&chosen.length<target){
    const hp=mix(pool.filter(q=>q.t==='Bahasa hipotetis'&&eligible(q))).sort((a,b)=>Number(fresh(b))-Number(fresh(a))||score(b)-score(a));
    if(hp.length)add([hp[0]]);
   }
  }
  while(chosen.length<target){
   let candidates=pool.filter(eligible);if(!candidates.length)break;const distinct=candidates.filter(q=>!usedFingerprints.has(fp19(q)));if(distinct.length)candidates=distinct;
   if(topic==='Semua materi'&&difficulty==='Campuran'&&s==='PPU'){
    const single=candidates.filter(q=>!q.group&&q.t!=='Bahasa hipotetis');if(single.length)candidates=single;
   }
   // Prefer new passage families and unseen items, but never omit requested filters.
   const separate=candidates.filter(q=>!q.group||!usedGroups.has(q.group));if(separate.length)candidates=separate;
   let best=null,bestValue=-Infinity;for(const q of mix(candidates)){const value=score(q)+Math.random()*1.3;if(value>bestValue){best=q;bestValue=value}}if(!best)break;add([best]);
  }
  const grouped=[],map=new Map();for(const block of blocks)for(const q of block){if(q.group){if(!map.has(q.group)){const g=[];map.set(q.group,g);grouped.push(g)}map.get(q.group).push(q)}else grouped.push([q])}
  result.push(...mix(grouped).flat());
 }
 write('recent-forms-v20',[...new Set([...recentFP,...result.map(fp19)])].slice(-250));
 write('recent-questions-v20',[...new Set([...sigRecent,...result.map(signature)])].slice(-1000));
 return {qs:result,repeat:0};
}
refSession17=selectBank18;
tierSession=selectBank18;
buildSimulation16=sub=>selectBank18(sub,20,'Semua materi','bank','Campuran',true).qs;
reviewStart16=function(key=null){
 const rows=review16().filter(r=>key?r.key===key:r.ready);if(!rows.length){toast('Belum ada materi jatuh tempo.');return}
 const recent=recentKeys18(),qs=[];
 for(const row of rows.slice(0,4)){const level=row.acc===null||row.acc<50?'Mudah':row.acc<80?'Sedang':'Sulit',pool=mix(training24.filter(q=>q.s===row.s&&q.t===row.topic&&!flagged16(q)));pool.sort((a,b)=>Number(recent.has(id18(a)))-Number(recent.has(id18(b)))||Number(b.level===level)-Number(a.level===level));qs.push(...pool.slice(0,3).map(shuffleQuestion))}
 if(qs.length)launch(qs,'Pengulangan terjadwal','latihan',{review16:true});else toast('Tidak ada soal aktif yang sesuai.');
};
startRef17=function(sub,kind='campuran'){
 if(kind==='hipotetis'){launch(selectBank18('PPU',10,'Bahasa hipotetis','bank').qs,'Bahasa hipotetis','latihan');return}
 if(kind==='paket'){const recent=recentKeys18(),packs=mix(trainingPacks24[sub]).filter(p=>!p.some(flagged16));packs.sort((a,b)=>a.filter(q=>recent.has(id18(q))).length-b.filter(q=>recent.has(id18(q))).length);if(packs.length)launch(packs[0].map(shuffleQuestion),'Paket bacaan '+sub,'latihan');else toast('Paket tidak tersedia.');return}
 launch(selectBank18(sub,20,'Semua materi','bank').qs,'Latihan referensi '+sub,'latihan');
};
const REF_LINKS18='<p><a href="https://ejaan.kemendikdasmen.go.id/" target="_blank" rel="noopener">Pedoman EYD V</a> · <a href="https://kbbi.kemendikdasmen.go.id/" target="_blank" rel="noopener">KBBI Daring</a></p>';
function bankNotice18(){return '<section class="adaptive-callout compact"><div><h3>Kualitas bank soal ditingkatkan</h3><p>10.000 soal v20 · 80 soal inti orisinal dan generator yang direvisi. Riwayat sebelumnya tetap tersimpan, tetapi katalog baru memiliki identitas soal tersendiri.</p></div><button class="primary" onclick="go(\'reference17\')">Lihat cakupan bank</button></section>'}
refPage17=function(){
 const s=BANK_STATS18;
 $('app').innerHTML=headerHtml('Latihan / Bank referensi v20')+'<section class="adaptive-hero"><div><span class="kicker">Bank soal v20.0</span><h1>Latihan dari pola referensi<span>.</span></h1><p>Kunci seluruh butir aktif diperiksa melalui aturan, penalaran, atau kriteria konteks internal; paket inti ditelaah secara langsung. Tidak menyalin soal PDF.</p><div class="button-row"><button class="primary" onclick="startRef17(\'PPU\')">Latihan PPU · 20</button><button class="primary" onclick="startRef17(\'PBM\')">Latihan PBM · 20</button></div></div><div class="daily-card"><span>Bank soal aktif</span><strong>10.000</strong><span>5.000 PPU · 5.000 PBM</span></div></section><div class="learning-strip"><div><span>Paket bacaan</span><strong>'+s.sets.toLocaleString('id-ID')+'</strong></div><div><span>Situasi dasar orisinal</span><strong>'+s.scenarios+'</strong></div><div><span>Ragam pola generator</span><strong>'+s.forms+'</strong></div><div><span>Bahasa hipotetis</span><strong>400</strong></div></div><div class="upgrade-grid upgrade-section"><section class="panel pad"><h2>PPU</h2><p>4.000 soal bacaan, 600 soal relasi dan makna kata, serta 400 soal bahasa hipotetis.</p><p>'+LEVELS.map(l=>l+' '+s.levels.PPU[l].toLocaleString('id-ID')).join(' · ')+'</p><div class="button-row"><button class="secondary" onclick="startRef17(\'PPU\',\'paket\')">Paket bacaan · 5 soal</button><button class="secondary" onclick="startRef17(\'PPU\',\'hipotetis\')">Bahasa hipotetis · 10</button></div></section><section class="panel pad"><h2>PBM</h2><p>5.000 soal penyuntingan, keutuhan paragraf, struktur kalimat, diksi, ejaan, dan variasi bentuk.</p><p>'+LEVELS.map(l=>l+' '+s.levels.PBM[l].toLocaleString('id-ID')).join(' · ')+'</p><button class="secondary" onclick="startRef17(\'PBM\',\'paket\')">Paket bacaan · 5 soal</button></section></div><section class="panel pad upgrade-section"><h2>Rujukan pola dan batas penggunaan</h2><p>Wangsit Om Jero 2026 · 112 halaman PDF pindaian.</p>'+REFERENCE17.sections.map(([sub,p,n])=>'<p><b>'+e(sub)+'</b> · halaman PDF '+p+' · '+n+' nomor</p>').join('')+'<p>Katalog baru menggunakan '+s.scenarios+' situasi dasar, lima skenario perbandingan data dan paket inti dengan beragam struktur argumentasi, variasi data yang mengubah hasil penalaran, serta pola kebahasaan terstruktur. Data pengamatan dalam bacaan merupakan ilustrasi fiktif untuk latihan, bukan laporan penelitian nyata. Soal yang dihasilkan dapat muncul kembali; tidak semuanya ditulis satu per satu atau ditelaah pakar. Mudah: informasi tersurat atau satu kaidah; Sedang: penerapan konteks atau beberapa kaidah; Sulit: penalaran lintas kalimat, pengujian asumsi, atau evaluasi bukti. Klasifikasi pedagogis, bukan kalibrasi SNPMB 2027. Riwayat dan soal lama yang pernah disimpan tetap tersedia sebagai arsip.</p>'+REF_LINKS18+'</section>';
};
editorialSession16=function(sub='Campuran',theme='Semua tema'){
 const recent=recentKeys18(),subs=sub==='Campuran'?['PPU','PBM']:[sub],qs=[];
 for(const s of subs){const p=mix(trainingPacks24[s].filter(p=>(theme==='Semua tema'||p[0].theme===theme)&&!p.some(flagged16))).sort((a,b)=>a.filter(q=>recent.has(id18(q))).length-b.filter(q=>recent.has(id18(q))).length)[0];if(p)qs.push(...p.map(shuffleQuestion))}
 if(qs.length)launch(qs,'Paket bacaan '+sub,'latihan');else toast('Tidak ada paket aktif.');
};
editorialPage16=function(){
 $('app').innerHTML=headerHtml('Paket bacaan / v20')+'<section class="adaptive-hero"><div><span class="kicker">Bacaan orisinal</span><h1>Latihan per bacaan<span>.</span></h1><p>Setiap paket berisi lima pertanyaan dari satu teks. Pilih tema untuk memusatkan latihan.</p><div class="button-row"><button class="primary" onclick="editorialSession16()">Campuran · 10 soal</button><button class="secondary" onclick="editorialSession16(\'PPU\')">PPU</button><button class="secondary" onclick="editorialSession16(\'PBM\')">PBM</button></div></div><div class="daily-card"><span>Paket baru</span><strong>1.800</strong><span>80 situasi dasar · 6 tema</span></div></section><div class="upgrade-grid editorial-grid16">'+[...new Set(CASES18.map(c=>c[0]))].map(t=>'<section class="panel pad"><h3>'+e(t)+'</h3><p>'+CASES18.filter(c=>c[0]===t).length+' situasi dasar dengan variasi bukti dan pertanyaan.</p><div class="button-row"><button class="secondary" onclick="editorialSession16(\'PPU\',\''+t+'\')">PPU · 5 soal</button><button class="secondary" onclick="editorialSession16(\'PBM\',\''+t+'\')">PBM · 5 soal</button></div></section>').join('')+'</div>';
};
const dash18=dashboard;dashboard=function(){dash18();$('app').innerHTML=$('app').innerHTML.replace('Latihan berbasis referensi','Bank referensi v20').replace('Pola PPU dan PBM dari PDF, bacaan orisinal, serta bahasa hipotetis. Pemilihan soal telah disesuaikan.','10.000 soal aktif · 5.000 PPU dan 5.000 PBM. Riwayat lama tetap tersimpan.').replace('10.000 soal tetap dan generator variasi lokal','10.000 soal katalog baru dan generator variasi lokal').replace('36 soal dengan bacaan dan pengecoh yang disusun khusus.','1.800 paket bacaan dari katalog v20.')};
const practice18=practice;practice=function(){practice18();$('app').innerHTML=$('app').innerHTML.replace('Generator otomatis','Generator v20 (variasi tambahan)').replace('Bank tetap (','Bank referensi (').replace('Paket memadukan bacaan editorial, kelompok bacaan, dan soal singkat','Paket memakai bank baru: kelompok bacaan dan pola soal singkat').replace('Latihan berbasis referensi','Bank referensi v20').replace('Pola PPU dan PBM dari PDF, bacaan orisinal, serta bahasa hipotetis. Pemilihan soal telah disesuaikan.','10.000 soal aktif; mode latihan dan simulasi memakai katalog ini.')};
const quality18=qualityPage9;
qualityPage9=function(){quality18();$('app').innerHTML=$('app').innerHTML.replace('Audit akademik v13–16','Audit tambahan katalog v20').replace('soal katalog tetap','soal katalog v20').replace('katalog 10.000 belum divalidasi individual oleh ahli','katalog 10.000 dibangun ulang dan belum divalidasi individual oleh ahli')+'<section class="panel pad upgrade-section"><h2>Audit perombakan v20</h2><p>'+BANK_STATS18.total.toLocaleString('id-ID')+' soal baru · '+BANK_STATS18.sets.toLocaleString('id-ID')+' paket · '+BANK_STATS18.scenarios+' situasi dasar · '+BANK_STATS18.forms+' pola generator. Semua ID materi menggunakan generasi baru. Semua soal aktif melewati telaah internal; bukan validasi oleh pakar eksternal.</p><button class="secondary" onclick="go(\'reference17\')">Cakupan dan sumber</button></section>'};
function startCore19(sub='Campuran',index=null){
 const subs=sub==='Campuran'?['PPU','PBM']:[sub],recent=recentKeys18(),qs=[];
 for(const s of subs){
  let packs=trainingPacks24[s].filter(p=>p[0].editorial19&&!p.some(flagged16));
  if(index!==null)packs=packs.filter(p=>p[0].group===s+'-ed19-'+index);
  packs=mix(packs).sort((a,b)=>a.filter(q=>recent.has(id18(q))).length-b.filter(q=>recent.has(id18(q))).length);
  if(packs.length)qs.push(...packs[0].map(shuffleQuestion));
 }
 if(qs.length)launch(qs,'Paket inti akademik '+sub,'latihan');else toast('Paket inti tidak tersedia.');
}
const fmt19=n=>n.toLocaleString('id-ID');
function corePanel19(){
 return '<section class="panel pad upgrade-section"><h2>Paket inti akademik</h2><p>16 bacaan orisinal · 80 soal yang ditulis langsung. Berlatih menafsirkan bukti, menguji asumsi, dan menyunting teks beragam tanpa bergantung pada angka. Pembahasan setiap opsi tersedia.</p><div class="button-row"><button class="primary" onclick="startCore19()">Campuran · 10</button><button class="secondary" onclick="startCore19(\'PPU\')">PPU · 5</button><button class="secondary" onclick="startCore19(\'PBM\')">PBM · 5</button></div><div class="upgrade-grid" style="margin-top:16px">'+['PPU','PBM'].map(s=>'<div><h3>'+s+'</h3>'+trainingPacks24[s].filter(p=>p[0].editorial19).map(p=>'<div class="button-row" style="margin:8px 0"><button class="secondary" onclick="startCore19(\''+s+'\','+p[0].group.split('-').pop()+')">'+e(p[0].theme)+' · '+e(p[0].structure19)+'</button></div>').join('')+'</div>').join('')+'</div></section>';
}
function lookupReview20(){
 const input=$('review-id20'),box=$('review-detail20'),id=Number(input.value.replace(/^B(?:20|24)-/i,'').trim());
 const q=bank.find(x=>x.id===id);
 if(!q||!q.review20){box.innerHTML='<p>Masukkan ID katalog yang valid (1–10.000).</p>';return;}
 box.innerHTML='<h3>'+e(q.code16)+' · '+e(q.s)+' · '+e(q.t)+'</h3><p>'+e(q.p)+'</p><p><b>'+e(q.q)+'</b></p><p><b>Dasar pemeriksaan:</b> '+e(q.review20.proof)+'</p>'+((q.review20.evidence||[]).length?'<p><b>Bukti bacaan:</b> '+q.review20.evidence.map(e).join(' · ')+'</p>':'')+'<ol type="A">'+q.o.map(o=>'<li><b>'+e(o)+'</b> — '+(q.review20.verdicts[o]?'Sesuai kriteria kunci':'Tidak memenuhi kriteria kunci')+'. '+e(q.why[o])+'</li>').join('')+'</ol><p>Metode: '+e(q.review20.method)+'. Telaah internal, bukan pembuktian independen oleh ahli.</p>';
}
function auditPanel19(){
 const categories=Object.entries(audit20.counts).map(([name,n])=>'<p><b>'+e(name)+'</b> · '+fmt19(n)+' soal</p>').join('');
 return '<section class="panel pad upgrade-section"><h2>Audit kunci seluruh katalog v20</h2><div class="learning-strip"><div><span>Diperiksa per butir</span><strong>'+fmt19(audit20.total)+'</strong></div><div><span>Kunci cocok dengan kriteria</span><strong>'+fmt19(audit20.passed)+'</strong></div><div><span>Konflik terhadap kriteria</span><strong>'+audit20.failures+'</strong></div><div><span>Butir inti editorial</span><strong>'+audit20.counts['telaah paket editorial']+'</strong></div></div><h3>Jenis pemeriksaan</h3>'+categories+'<p>Penilaian berbasis kriteria internal yang ditelaah per keluarga soal dan diuji pada pilihan setiap butir. Untuk soal konteks, pemeriksaan adalah kecocokan dengan pola dan bukti yang ditentukan, bukan penilaian semantik bebas oleh pakar. Tidak ada klaim kesetaraan terukur dengan buku atau UTBK 2027. Soal yang dihasilkan di luar katalog harus lulus pemeriksaan sebelum digunakan.</p><h3>Periksa dasar jawaban berdasarkan ID</h3><div class="button-row"><input id="review-id20" type="text" inputmode="numeric" placeholder="ID soal, mis. 5001" aria-label="ID soal" /><button class="secondary" onclick="lookupReview20()">Lihat pemeriksaan</button></div><div id="review-detail20"></div><p>Rujukan: <a href="https://ejaan.kemendikdasmen.go.id/" target="_blank" rel="noopener">EYD V</a> · <a href="https://kbbi.kemendikdasmen.go.id/" target="_blank" rel="noopener">KBBI</a> · <a href="https://files.snpmb.id/web2027/Informasi%20SNPMB%202027.pdf#page=23" target="_blank" rel="noopener">Format SNBT 2027 (hal. 23)</a>.</p></section>';
}
const oldReference19=refPage17;refPage17=function(){oldReference19();$('app').innerHTML+=corePanel19()+auditPanel19()};
const oldEditorial19=editorialPage16;editorialPage16=function(){oldEditorial19();$('app').innerHTML=corePanel19()+$('app').innerHTML};
const oldQuality19=qualityPage9;qualityPage9=function(){oldQuality19();$('app').innerHTML=auditPanel19()+$('app').innerHTML};
const oldExplain19=explain;
explain=function(q,a){
 const html=oldExplain19(q,a);
 const detail=q.review20?'<p class="muted">Status pemeriksaan: '+e(q.review20.method)+' · '+e(q.code16)+'</p><p><b>Dasar pemeriksaan:</b> '+e(q.review20.proof)+'</p>'+((q.review20.evidence||[]).length?'<details><summary>Lihat kalimat bukti</summary><p>'+q.review20.evidence.map(e).join(' · ')+'</p></details>':''):'<p class="muted">Arsip soal dari versi lama; belum melalui audit v24.</p>';
 return html.replace('<h4>Konsep yang diuji</h4>',detail+'<h4>Konsep yang diuji</h4>');
};
// Archived bookmarks remain intact. Practice always selects a checked v20 question.
function auditedArchive20(items,title){
 const used=new Set(),qs=[];let replaced=0;
 for(const x of mix(items).slice(0,40)){
  let q=training24.find(y=>y.code16===x.code16&&signature(y)===signature(x));
  if(!q)q=training24.find(y=>signature(y)===signature(x));
  if(!q&&x.bankVersion===20&&x.review20&&daily24(x)&&x.code16?.startsWith('G20-')&&review20(x).expected===x.a&&review20(x).ok)q=x;
  if(!q||flagged16(q)||used.has(signature(q))){
   let alternatives=training24.filter(y=>y.s===x.s&&y.t===x.t&&!flagged16(y)&&!used.has(signature(y)));
   if(!alternatives.length)alternatives=training24.filter(y=>y.s===x.s&&!flagged16(y)&&!used.has(signature(y)));
   if(!alternatives.length)continue;
   const same=alternatives.filter(y=>y.level===x.level);q=pick(same.length?same:alternatives);replaced++;
  }
  used.add(signature(q));qs.push(shuffleQuestion(q));
 }
 if(!qs.length){toast('Tidak ada soal yang dapat dilatih.');return;}
 launch(qs,title,'latihan');
 if(replaced)toast(replaced+' soal arsip diganti dengan soal materi sejenis yang lolos audit v24. Simpanan asli tetap utuh.');
}
retryMistakes=function(){if(mistakes.length)auditedArchive20(mistakes,'Ulang kesalahan')};
const oldSaved20=savedPage;
savedPage=function(){oldSaved20();$('app').innerHTML=$('app').innerHTML.replace("launch(mix(saved).slice(0,40),'Soal tersimpan')","auditedArchive20(saved,'Soal tersimpan')").replace('Latih soal ini','Latih soal atau materi terkait (v24)');if(saved.some(q=>q.bankVersion!==20))$('app').innerHTML='<p class="muted">Simpanan versi lama tetap sebagai arsip. Saat latihan, soal yang berubah diganti dengan soal setopik yang telah melewati audit v24.</p>'+$('app').innerHTML;};
render();
