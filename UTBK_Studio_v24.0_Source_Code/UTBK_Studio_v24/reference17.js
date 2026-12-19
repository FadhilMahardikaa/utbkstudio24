/* Reference-based sampling, original question content, catalogue IDs unchanged. */
const REFERENCE17={title:'Wangsit Om Jero 2026 (PDF pengguna)',pages:112,sections:[['PBM','22–39',115],['PPU','61–81',133],['PPU · bahasa hipotetis','108–109',12]],note:'Nomor terakhir pada masing-masing bagian. Sumber latihan mencantumkan tahun 2019–2025; bukan dokumen soal resmi SNPMB 2027.'};
const REF_ITEMS17=REF_PACKS17.flat();
const REF_ALL17=[...REF_ITEMS17,...REF_HYP17];
const REF_CATALOGUE17=[...bank,...allCurated16,...REF_ALL17];
if(!curriculumTopics.PPU.includes('Bahasa hipotetis'))curriculumTopics.PPU.push('Bahasa hipotetis');
if(!AD_KEYS.includes('PPU · Bahasa hipotetis'))AD_KEYS.push('PPU · Bahasa hipotetis');
for(const q of REF_ALL17){const k=q.s+' · '+q.t+'|'+q.level;const pool=adPool.get(k)||[];pool.push(q);adPool.set(k,pool)}
// Reading of the scanned source yielded qualitative priorities (not exact frequency estimates).
const REF_WEIGHTS17={
 PPU:{'Makna kontekstual':4,'Makna kias':3,'Hubungan antarkata':4,'Analogi kata':3,'Hiponim dan hipernim':3,'Kelompok kata berpasangan':4,'Pola frasa':4,'Hubungan antarkalimat':4,'Makna tersirat':3,'Simpulan bacaan':3,'Gagasan utama':3,'Kata rujukan':2,'Evaluasi informasi':1,'Asumsi bacaan':1,'Bahasa hipotetis':2},
 PBM:{'Kalimat inti':4,'Kalimat efektif':4,'Kalimat mubazir':3,'Penggabungan kalimat':3,'Penempatan kalimat':4,'Kepaduan paragraf':3,'Ketepatan diksi':4,'Penulisan kata serapan':3,'Konjungsi dan tanda baca':4,'Penyuntingan EYD V':4,'Judul bacaan':3,'Penulisan huruf':3,'Penulisan kata depan':3,'Pengurutan kalimat':4,'Melengkapi paragraf':4,'Pemvariasian kalimat':4}
};
const oldTopics17=availableTopics;
availableTopics=function(s,l,src){const topics=oldTopics17(s,l,src);return s==='PPU'&&!topics.includes('Bahasa hipotetis')?[...topics,'Bahasa hipotetis']:topics};
const oldTier17=tierSession, oldCandidate17=tierCandidate;
tierCandidate=function(s,l,t=null){const extra=REF_ALL17.filter(q=>q.s===s&&q.level===l&&(!t||q.t===t)&&!flagged16(q));if(extra.length&&(t==='Bahasa hipotetis'||Math.random()<.30))return shuffleQuestion(pick(extra));return oldCandidate17(s,l,t)};
function refSession17(sub,n,topic='Semua materi',source='generator',difficulty='Campuran',simulation=false){
 const subs=sub==='Campuran'?['PPU','PBM']:[sub],qs=[],seen=new Set(),recent=new Set(records.slice(0,40).flatMap(h=>(h.attempts12||[]).map(a=>a.qid||a.code16))),recentSig=new Set(read('recent-questions-v9',[]));
 // Existing key for sessions built by v8.
 try{for(const sig of JSON.parse(localStorage.getItem('utbkstudio-recent-questions-v9')||'[]'))recentSig.add(sig)}catch{}
 for(let si=0;si<subs.length;si++){
  const s=subs[si],target=Math.floor(n/subs.length)+(si<n%subs.length?1:0),blocks=[],selected=[],topics={},levels={},coreUsed=new Set(),families=new Set();
  const weight=q=>REF_WEIGHTS17[s][q.t]||1,eligible=q=>q.s===s&&(topic==='Semua materi'||q.t===topic)&&(difficulty==='Campuran'||q.level===difficulty)&&!flagged16(q);
  const fresh=q=>!recent.has(q.id||q.code16)&&!recentSig.has(signature(q));
  const add=pack=>{const items=pack.map(shuffleQuestion);blocks.push(items);for(const q of items){selected.push(q);seen.add(signature(q));coreUsed.add(core16(q));topics[q.t]=(topics[q.t]||0)+1;levels[q.level]=(levels[q.level]||0)+1}};
  const score=q=>(fresh(q)?8:0)+(coreUsed.has(core16(q))?-10:0)+weight(q)/(1+(topics[q.t]||0)*2)+(difficulty==='Campuran'?Math.max(0,target/3-(levels[q.level]||0)):0)+(q.reference17?2:0)-(lengthCue16(q)?1:0);
  if(topic==='Semua materi'&&difficulty==='Campuran'){
   const ref=mix(REF_PACKS17.filter(p=>p.every(eligible))).sort((a,b)=>b.reduce((v,q)=>v+Number(fresh(q)),0)-a.reduce((v,q)=>v+Number(fresh(q)),0));
   if(target>=5&&ref.length)add(ref[0]);
   const curated=mix(CURATED16.filter(p=>p.every(eligible))).sort((a,b)=>b.reduce((v,q)=>v+Number(fresh(q)),0)-a.reduce((v,q)=>v+Number(fresh(q)),0));
   if(target>=12&&curated.length&&curated[0].length<=target-selected.length)add(curated[0]);
   // 3–5 grouped questions per reading with intact blocks, not shuffled individually across texts.
   let pool=mix(packIndex8[s]).filter(p=>p.every(eligible));
   if(source==='generator'&&!simulation){for(let i=0;i<12;i++)pool.unshift(readingPack8(pick(curriculum),10+Math.floor(Math.random()*10),s))}
   while(selected.length+5<=target-(s==='PPU'?2:1)&&selected.length<target*.75){
    const candidates=pool.filter(p=>p.length<=target-selected.length&&p.every(q=>!seen.has(signature(q))&&!flagged16(q))&&!families.has(p[0].group?.split('-').slice(0,2).join('-')));
    if(!candidates.length)break;
    const pack=candidates.map(p=>({p,v:p.reduce((a,q)=>a+score(q),0)/p.length+Math.random()})).sort((a,b)=>b.v-a.v)[0].p;
    families.add(pack[0].group?.split('-').slice(0,2).join('-'));add(pack);
   }
   if(s==='PPU'&&target>=5&&selected.length<target){const hp=mix(REF_HYP17.filter(eligible)).sort((a,b)=>score(b)-score(a));if(hp.length)add([hp[0]])}
  }
  const pool=mix(REF_CATALOGUE17.filter(eligible));
  while(selected.length<target){
   let choices=pool.filter(q=>!seen.has(signature(q)));
   if(!choices.length)break;
   // Only select standalone items for an unfiltered session when possible; retain text for targeted questions.
   if(topic==='Semua materi'&&difficulty==='Campuran'){const stand=choices.filter(q=>!q.group);if(stand.length)choices=stand}
   let best=null,bestScore=-Infinity;
   for(const q of choices){const v=score(q);if(v>bestScore){best=q;bestScore=v}}
   add([best]);
  }
  // Coalesce any selected questions from the same reading into a contiguous block.
  const grouped=[],by=new Map();for(const b of blocks){for(const q of b){if(q.group){if(!by.has(q.group)){const g=[];by.set(q.group,g);grouped.push(g)}by.get(q.group).push(q)}else grouped.push([q])}}
  qs.push(...mix(grouped).flat());
 }
 try{localStorage.setItem('utbkstudio-recent-questions-v9',JSON.stringify([...new Set([...recentSig,...qs.map(signature)])].slice(-800)))}catch{}
 return {qs,repeat:0};
}
tierSession=function(s,n,t='Semua materi',src='generator',lvl='Campuran'){
 const r=refSession17(s,n,t,src,lvl);if(r.qs.length===n)return r;
 // Fixed-size bank may be exhausted for large focused sessions. Existing generator handles ordinary topics.
 if(t!=='Bahasa hipotetis')return oldTier17(s,n,t,src,lvl);
 return r;
};
buildSimulation16=function(sub){return refSession17(sub,20,'Semua materi','bank','Campuran',true).qs};
const beforeReview17=reviewStart16;
reviewStart16=function(key=null){
 if(key==='PPU · Bahasa hipotetis'){const pool=mix(REF_HYP17.filter(q=>!flagged16(q)));if(!pool.length){toast('Belum ada soal aktif.');return}launch(pool.slice(0,3).map(shuffleQuestion),'Ulang Bahasa hipotetis','latihan',{review16:true});return}
 return beforeReview17(key);
};
function startRef17(sub,kind='campuran'){
 if(kind==='hipotetis'){launch(refSession17('PPU',10,'Bahasa hipotetis').qs,'Bahasa hipotetis','latihan');return}
 if(kind==='paket'){const packs=REF_PACKS17.filter(p=>p[0].s===sub&&!p.some(flagged16));if(!packs.length){toast('Paket tidak tersedia.');return}const recent=new Set(records.slice(0,30).flatMap(h=>(h.attempts12||[]).map(a=>a.code16)));const pack=mix(packs).sort((a,b)=>a.filter(q=>recent.has(q.code16)).length-b.filter(q=>recent.has(q.code16)).length)[0];launch(pack.map(shuffleQuestion),'Paket referensi '+sub,'latihan',{editorial16:true});return}
 launch(refSession17(sub,20).qs,'Latihan referensi '+sub,'latihan');
}
function refPage17(){
 $('app').innerHTML=headerHtml('Latihan / Referensi')+'<section class="adaptive-hero"><div><span class="kicker">Reference-based question engine</span><h1>Latihan referensi<span>.</span></h1><p>Berlatih melalui pola soal dalam dokumen yang kamu berikan. Teks, pilihan dan pembahasan baru disusun khusus untuk studio.</p><div class="button-row"><button class="primary" onclick="startRef17(\'PPU\')">PPU · 20 soal</button><button class="primary" onclick="startRef17(\'PBM\')">PBM · 20 soal</button></div></div><div class="daily-card"><span>Bank tetap</span><strong>10.000</strong><span>'+REF_ALL17.length+' latihan baru · '+REF_ITEMS17.length+' editorial · '+REF_HYP17.length+' pola bahasa rekaan</span></div></section><div class="upgrade-grid upgrade-section"><section class="panel pad"><h2>PPU</h2><p>Makna kontekstual dan kias, relasi kata, pola frasa, rujukan, hubungan kalimat, serta simpulan.</p><div class="button-row"><button class="secondary" onclick="startRef17(\'PPU\',\'paket\')">Paket bacaan · 4 soal</button><button class="secondary" onclick="startRef17(\'PPU\',\'hipotetis\')">Bahasa hipotetis · 10 soal</button></div><details><summary>Cara memecahkan bahasa hipotetis</summary><p>Bandingkan terjemahan yang hanya berbeda satu unsur. Tandai kode pelaku, tindakan, dan objek. Setelah itu, uji posisi kata serta imbuhan pada contoh jamak atau pasif. Jangan menganggap semua bahasa rekaan memakai urutan bahasa Indonesia.</p></details></section><section class="panel pad"><h2>PBM</h2><p>Inti kalimat, penyuntingan, kata baku, kohesi paragraf, penempatan, konjungsi dan pemvariasian kalimat.</p><button class="secondary" onclick="startRef17(\'PBM\',\'paket\')">Paket bacaan · 4 soal</button></section></div><section class="panel pad upgrade-section"><h2>Rujukan dan cakupan</h2><p>'+e(REFERENCE17.title)+' · '+REFERENCE17.pages+' halaman PDF pindaian.</p>'+REFERENCE17.sections.map(([s,p,n])=>'<p><b>'+e(s)+'</b> · halaman PDF '+p+' · '+n+' nomor</p>').join('')+'<p>'+e(REFERENCE17.note)+' Prioritas topik bersifat kualitatif, bukan persentase kisi-kisi resmi. Kumpulan 10.000 lama tetap tersedia dan belum diperiksa manual satu per satu. Tidak ada soal asli dokumen yang disalin.</p><p><a href="https://ejaan.kemendikdasmen.go.id/" target="_blank" rel="noopener">EYD V</a> · <a href="https://kbbi.kemendikdasmen.go.id/" target="_blank" rel="noopener">KBBI</a></p></section>';
}
const baseNav17=nav;nav=function(){baseNav17();$('nav').innerHTML+='<button class="'+(page==='reference17'?'active':'')+'" onclick="go(\'reference17\')">Referensi</button>'};
const baseRender17=render;render=function(){if(page==='reference17'){nav();refPage17()}else baseRender17()};
const refCallout17=()=>'<section class="adaptive-callout compact"><div><h3>Latihan berbasis referensi</h3><p>Pola PPU dan PBM dari PDF, bacaan orisinal, serta bahasa hipotetis. Pemilihan soal telah disesuaikan.</p></div><button class="primary" onclick="go(\'reference17\')">Buka referensi</button></section>';
const basePractice17=practice;practice=function(){basePractice17();$('app').innerHTML=$('app').innerHTML.replace('<div class="setup-layout">',refCallout17()+'<div class="setup-layout">')};
const baseDashboard17=dashboard;dashboard=function(){baseDashboard17();$('app').innerHTML=$('app').innerHTML.replace('<div class="path-grid">',refCallout17()+'<div class="path-grid">')};
const baseQuality17=qualityPage9;qualityPage9=function(){baseQuality17();const good=REF_ALL17.filter(q=>q.o.length===5&&new Set(q.o.map(optNorm9)).size===5&&q.o.every(o=>q.why[o])&&new Set(Object.values(q.why)).size===5&&q.steps.length>=2).length;$('app').innerHTML+='<section class="panel pad upgrade-section"><h2>Audit referensi v17</h2><p>'+good+'/'+REF_ALL17.length+' latihan baru memenuhi pemeriksaan bentuk, kunci terhubung ke alasan dan kelengkapan alasan tiap opsi. Ini bukan validasi pakar atau bukti kesetaraan dengan UTBK.</p><button class="secondary" onclick="go(\'reference17\')">Lihat cakupan</button></section>'};
render();
