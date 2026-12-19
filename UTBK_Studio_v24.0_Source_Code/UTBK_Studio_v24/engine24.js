/* v24 learning and held-out papers. Existing bookmarks/history remain unchanged. */
const signature24Set=new Set(bank.filter(q=>q.simulation24).map(signature));
const isReserve24=q=>q.simulation24||!daily24(q)||signature24Set.has(signature(q));
const exposed24=()=>{
 const a=new Set(read('paper-open-v24',[]));
 for(const h of records){if(h.paper24)a.add(h.paper24);for(const t of h.attempts12||[])if(t.code16)a.add(t.code16)}
 for(const q of [...saved,...mistakes])if(q.code16)a.add(q.code16);
 return a;
};
function paperExposure24(p,seen=exposed24()){return seen.has(p.id)?20:p.items.filter(q=>seen.has(q.code16)||seen.has('B20-'+q.id)).length}
function choosePaper24(sub){
 const seen=exposed24(),available=(paperBank24[sub]||[]).filter(p=>!p.items.some(flagged16));
 return available.slice().sort((a,b)=>paperExposure24(a,seen)-paperExposure24(b,seen)||a.id.localeCompare(b.id))[0]||null;
}
buildSimulation16=sub=>{const p=choosePaper24(sub);return p?p.items.map(shuffleQuestion):[]};
function openPaper24(sub,id=null){
 const p=id?(paperBank24[sub]||[]).find(x=>x.id===id):choosePaper24(sub);
 if(!p||p.items.some(flagged16)){toast('Paket simulasi tidak tersedia atau berisi soal yang dilaporkan. Pilih paket lain.');return}
 const exposure=paperExposure24(p);
 launch(p.items.map(shuffleQuestion),sub,'tryout',{official:true,limit:sub==='PPU'?900:1500,paper24:p.id,priorExposure24:exposure});
}
simulation8=sub=>openPaper24(sub);
const launch24before=launch;
launch=function(qs,s='Ulangan',mode='latihan',settings={},approved=false){
 if(!settings.official){
  const used=new Set();qs=qs.map(q=>{
   if(!isReserve24(q)&&!used.has(signature(q))){used.add(signature(q));return q}
   let pool=training24.filter(x=>x.s===q.s&&x.t===q.t&&!flagged16(x)&&!used.has(signature(x)));
   if(!pool.length)pool=training24.filter(x=>x.s===q.s&&!flagged16(x)&&!used.has(signature(x)));
   if(!pool.length)return null;
   const same=pool.filter(x=>x.level===q.level);const k=shuffleQuestion(pick(same.length?same:pool));used.add(signature(k));return k;
  }).filter(Boolean);
 }else if(!settings.paper24||!paperBank24[s]?.some(p=>p.id===settings.paper24&&qs.length===20&&new Set(qs.map(q=>q.id)).size===20&&qs.every(q=>p.items.some(x=>x.id===q.id)))){
  toast('Paket simulasi tidak valid.');return;
 }
 if(!qs.length){toast('Tidak ada soal latihan aktif yang sesuai.');return}
 const was=session;launch24before(qs,s,mode,settings,approved);
 // Record exposure only after the session was actually opened, not after clicking a cancelled confirmation.
 if(session!==was&&session?.paper24)write('paper-open-v24',[...new Set([...read('paper-open-v24',[]),session.paper24])]);
};
const finish24before=finish;
finish=function(force=false){
 const active=session;
 finish24before(force);
 if(active?.finished&&active.summary&&active.paper24){
  active.summary.paper24=active.paper24;active.summary.priorExposure24=active.priorExposure24||0;write('history',records);
  if(page==='result')result();
 }
};
const oldReadiness24=readiness16;
readiness16=function(){
 return ['PPU','PBM'].map(s=>{
  const list=records.filter(h=>h.paper24&&h.s===s&&h.total===20&&h.priorExposure24===0).slice(0,3),n=list.length;
  const acc=n?Math.round(list.reduce((a,h)=>a+h.correct,0)/(n*20)*100):null,completion=n?Math.round(list.reduce((a,h)=>a+h.answered,0)/(n*20)*100):null;
  return {s,n,acc,completion,status:n<3?'Data paket baru belum cukup':acc>=prefs12.target&&completion>=90?'Target latihan tercapai':'Perlu penguatan'};
 });
};
const oldReady24=readyHtml16;
readyHtml16=function(){return oldReady24().replace('Rata-rata maksimal 3 simulasi 20 soal terbaru per subtes; status membutuhkan minimal 3 sesi.','Maksimal tiga paket v24 yang belum pernah dibuka saat dimulai. Paket yang diulang atau diketahui pernah dilatih tidak dihitung pada indikator ini. Status membutuhkan tiga sesi.')};
const oldAdaptive24=nextAdaptive12;
nextAdaptive12=function(focus,prior=[],chosen=[],forced=null,level=null){
 // Prefer a different question fingerprint where possible while still respecting adaptive topic and level.
 const used=new Set(chosen.map(fp24)),removed=[];
 for(const [k,pool] of adPool){const distinct=pool.filter(q=>!used.has(fp24(q))&&!isReserve24(q));if(distinct.length&&distinct.length!==pool.length){removed.push([k,pool]);adPool.set(k,distinct)}}
 try{return oldAdaptive24(focus,prior,chosen,forced,level)}finally{for(const [k,p] of removed)adPool.set(k,p)}
};
for(const [k,p] of adPool)adPool.set(k,p.filter(q=>!isReserve24(q)));
const f24=n=>n.toLocaleString('id-ID');
function hybridPanel24(){
 const a=audit24;
 return '<section class="panel pad upgrade-section"><h2>Bank hibrida v24</h2><div class="learning-strip"><div><span>Katalog aktif</span><strong>10.000</strong></div><div><span>Latihan harian</span><strong>'+f24(a.learning)+'</strong></div><div><span>Simulasi eksklusif</span><strong>'+f24(a.simulation)+'</strong></div><div><span>Butir ditulis langsung</span><strong>'+f24(a.direct)+'</strong></div></div><p>Latihan harian: '+f24(a.directDaily)+' editorial + '+f24(a.generatorDaily)+' generator. Simulasi: '+a.directSim+' editorial + '+f24(1000-a.directSim)+' generator. Target 6.000 editorial belum tercapai; tidak ada pelabelan ulang soal generator sebagai editorial.</p><button class="primary" onclick="go(\'papers24\')">Pilih paket simulasi</button></section>';
}
function papers24(){
 const seenForms=exposed24();
 $('app').innerHTML=headerHtml('Latihan / Simulasi eksklusif')+'<section class="adaptive-hero"><div><span class="kicker">Bank simulasi v24</span><h1>Uji kemampuan tanpa hafalan paket<span>.</span></h1><p>25 paket PPU dan 25 paket PBM, masing-masing 20 butir. Paket tetap tidak dipakai pada latihan harian. Soal yang pernah dikerjakan pada versi sebelum v24 ditandai bila dapat dikenali dari riwayat. Waktu latihan PPU 15 menit dan PBM 25 menit adalah acuan sebelumnya, bukan durasi resmi 2027 yang terkonfirmasi.</p><div class="button-row"><button class="primary" onclick="openPaper24(\'PPU\')">Paket PPU baru</button><button class="secondary" onclick="openPaper24(\'PBM\')">Paket PBM baru</button></div></div><div class="daily-card"><span>Bank eksklusif</span><strong>1.000</strong><span>50 paket · 20 soal</span></div></section>'+['PPU','PBM'].map(s=>'<section class="panel pad upgrade-section"><h2>'+s+' · '+paperBank24[s].filter(p=>paperExposure24(p,seenForms)===0).length+' dari 25 belum terpapar</h2><div class="paper-grid24">'+paperBank24[s].map(p=>{const seen=paperExposure24(p,seenForms),bad=p.items.some(flagged16);return '<button class="tile paper-tile24" '+(bad?'disabled':'')+' onclick="openPaper24(\''+s+'\',\''+p.id+'\')"><b>'+p.id+'</b><span>'+ (bad?'Dilaporkan':seen?'Pernah terpapar · '+seen+'/20':'Belum terpapar')+'</span></button>'}).join('')+'</div></section>').join('')+readyHtml16()+'<p><a href="'+SNPMB27+'" target="_blank" rel="noopener">Paparan resmi SNPMB 2027, halaman 23</a> · Hasil merupakan persentase latihan, bukan skor resmi.</p>';
}
function auditDetails24(){
 return '<section class="panel pad upgrade-section"><h2>Audit 10.000 butir v24</h2><div class="learning-strip"><div><span>Periksa kunci dan alasan</span><strong>'+f24(audit24.passed)+'</strong></div><div><span>Konflik internal</span><strong>'+audit24.issues.length+'</strong></div><div><span>Alasan opsi</span><strong>'+f24(audit24.optionReasons)+'</strong></div><div><span>Stem + opsi unik</span><strong>'+f24(audit24.distinct)+'</strong></div></div><p>Metode audit internal: '+Object.entries(audit24.methods).map(([k,v])=>e(k)+' '+f24(v)).join(' · ')+'. Pemeriksaan editorial merupakan telaah kunci dan bukti yang telah ditentukan; bukan validasi pakar atau kesetaraan statistik. Sinyal opsi kunci panjang: '+audit24.cues+'. '+audit24.similarFormSim+' butir simulasi memiliki stem + opsi yang juga terdapat di latihan dengan bacaan berbeda; ini kemiripan pola, bukan salinan butir utuh.</p><div class="button-row"><button class="secondary" onclick="downloadAudit24()">Unduh audit per butir (JSON)</button></div><h3>Periksa dasar jawaban berdasarkan ID</h3><p>Soal simulasi yang belum dikerjakan tidak dibuka di halaman audit agar tidak membocorkan kunci.</p><div class="button-row"><input id="review-id20" type="text" inputmode="numeric" placeholder="ID soal, mis. 5001" aria-label="ID soal" /><button class="secondary" onclick="lookupReview20()">Lihat pemeriksaan</button></div><div id="review-detail20"></div>'+REF_LINKS18+'</section>';
}
const lookup24before=lookupReview20;
lookupReview20=function(){
 const id=Number($('review-id20').value.replace(/^B(?:20|24)-/i,'').trim()),q=bank.find(x=>x.id===id);
 if(q?.simulation24&&!records.some(h=>h.paper24&&(paperBank24[h.s]||[]).some(p=>p.id===h.paper24&&p.items.some(x=>x.id===id)))){$('review-detail20').innerHTML='<p>Soal ini dicadangkan untuk simulasi. Selesaikan paketnya terlebih dahulu.</p>';return}
 lookup24before();
};
function downloadAudit24(){
 // Metadata only for uncompleted holdout items; no question or answer leakage.
 const done=new Set(records.filter(h=>h.paper24).map(h=>h.paper24)),shown=new Set(Object.values(paperBank24).flat().filter(p=>done.has(p.id)).flatMap(p=>p.items.map(q=>q.id)));
 const data={summary:audit24,items:bank.map(q=>({id:q.id,code:q.code16,sub:q.s,topic:q.t,level:q.level,origin:q.origin24,simulation:q.simulation24,method:q.review20.method,pass:true,...(!q.simulation24||shown.has(q.id)?{correct:q.o[q.a],proof:q.review20.proof,evidence:q.review20.evidence}:{} )}))};
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='UTBK-Studio-v24-Audit.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
const fullCore24=corePanel19;
corePanel19=function(){
 return fullCore24().replace('16 bacaan orisinal · 80 soal yang ditulis langsung.',''+f24(audit24.directDaily/5)+' bacaan inti latihan · '+f24(audit24.directDaily)+' soal yang ditulis langsung. '+audit24.directSim+' soal editorial disisihkan untuk simulasi.');
};
const viewDash24=dashboard;
dashboard=function(){viewDash24();$('app').innerHTML=$('app').innerHTML.replace('Bank referensi v20','Bank hibrida v24').replace('1.800 paket bacaan dari katalog v20.',f24(trainingPacks24.PPU.length+trainingPacks24.PBM.length)+' paket latihan; paket simulasi dipisahkan.').replace('10.000 soal aktif · 5.000 PPU dan 5.000 PBM. Riwayat lama tetap tersimpan.','9.000 latihan · 1.000 soal simulasi. Riwayat lama tetap tersimpan.')+hybridPanel24()};
const viewPractice24=practice;
practice=function(){viewPractice24();$('app').innerHTML=$('app').innerHTML.replace('Generator v20 (variasi tambahan)','Generator tervalidasi (variasi tambahan)').replace('Bank referensi (10.000 soal)','Bank latihan (9.000 soal)').replace('Simulasi tryout','Tryout latihan (bukan paket eksklusif)').replace('Paket memakai bank baru: kelompok bacaan dan pola soal singkat','Paket simulasi eksklusif terpisah dari latihan harian')+hybridPanel24()};
const viewEditor24=editorialPage16;
editorialPage16=function(){viewEditor24();$('app').innerHTML=$('app').innerHTML.replace('Paket bacaan / v20','Paket bacaan / v24').replace('<strong>1.800</strong>','<strong>'+f24(trainingPacks24.PPU.length+trainingPacks24.PBM.length)+'</strong>')};
refPage17=function(){$('app').innerHTML=headerHtml('Referensi / Bank hibrida')+hybridPanel24()+corePanel19()+auditDetails24()+'<section class="panel pad upgrade-section"><h2>Latihan sesuai pola referensi</h2><div class="button-row">'+['PPU','PBM'].map(s=>'<button class="primary" onclick="startRef17(\''+s+'\')">'+s+' · 20 soal</button><button class="secondary" onclick="startRef17(\''+s+'\',\'paket\')">'+s+' · 5 soal bacaan</button>').join('')+'<button class="secondary" onclick="startRef17(\'PPU\',\'hipotetis\')">Bahasa hipotetis · 10 soal</button></div></section><section class="panel pad upgrade-section"><h2>Rujukan pola soal</h2><p>Wangsit Om Jero 2026 (PDF pengguna, 112 halaman); PBM 22–39, PPU 61–81, bahasa hipotetis 108–109. Bentuk soal digunakan sebagai acuan, bukan kutipan teks. 20 bacaan tambahan ditulis secara langsung; variasi generator tetap ditandai. EYD V untuk ejaan, KBBI untuk leksikon, dan analisis sintaksis serta bacaan untuk makna.</p>'+REF_LINKS18+'</section>'};
qualityPage9=function(){$('app').innerHTML=headerHtml('Audit / v24')+hybridPanel24()+auditDetails24()+'<section class="panel pad upgrade-section"><h2>Laporan soal lokal</h2><p>'+qualityFlags9.length+' laporan tersimpan pada browser. Soal yang dilaporkan tidak digunakan pada latihan baru; paket simulasi terkait ditangguhkan.</p>'+(!qualityFlags9.length?'<p>Belum ada laporan.</p>':qualityFlags9.map((q,i)=>'<article class="quality-report"><b>'+e(q.category)+'</b><p>'+e(q.question.q)+'</p><p>'+e(q.note||'')+'</p><button class="tool" onclick="removeFlag9('+i+')">Hapus laporan</button></article>').join(''))+'<button class="secondary" onclick="exportQuality9()">Unduh laporan lokal</button></section>'};
const prevNav24=nav;nav=function(){prevNav24();$('nav').innerHTML+='<button class="'+(page==='papers24'?'active':'')+'" onclick="go(\'papers24\')">Simulasi</button>'};
const prevRender24=render;render=function(){if(page==='papers24'){nav();papers24()}else prevRender24()};
const prevResult24=result;result=function(){prevResult24();if(session?.summary?.paper24){const h=session.summary;const note=h.priorExposure24?'Paket ini pernah terpapar; tidak dihitung dalam indikator kesiapan paket baru.':'Paket pertama kali digunakan berdasarkan riwayat yang tersedia.'; $('app').innerHTML='<section class="panel pad upgrade-section"><h2>'+e(h.paper24)+'</h2><p>'+e(note)+'</p></section>'+$('app').innerHTML}};
render();
