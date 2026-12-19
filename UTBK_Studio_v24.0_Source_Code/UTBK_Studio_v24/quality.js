// Audit otomatis v9. Tidak mengklaim validasi oleh pakar atau kalibrasi terhadap skor UTBK.
const norm9=x=>String(x??'').normalize('NFKC').toLocaleLowerCase('id').replace(/\s+/g,' ').trim();
const optNorm9=x=>String(x??'').normalize('NFKC').replace(/\s+/g,' ').trim();
function auditBank9(){
 let issue=[],ids=new Set(),promptMap=new Map(),distribution={A:0,B:0,C:0,D:0,E:0},by={PPU:0,PBM:0},types={PPU:new Set(),PBM:new Set()},families=new Set(),groupCount=new Set(),sources=new Set(),reasonCount=0;
 for(const q of bank){
  const note=m=>issue.push({id:q.id,topic:q.t,message:m});
  if(ids.has(q.id))note('ID ganda');ids.add(q.id);
  if(!q.q||!q.p||!q.e||!q.r)note('Teks atau pembahasan kosong');
  if(!['PPU','PBM'].includes(q.s)||!LEVELS.includes(q.level))note('Subtes atau tingkat tidak valid');
  if(!Array.isArray(q.o)||q.o.length!==5||new Set(q.o.map(optNorm9)).size!==5||q.o.some(o=>!norm9(o)))note('Opsi tidak berjumlah lima atau ganda');
  if(!Number.isInteger(q.a)||q.a<0||q.a>=5)note('Kunci tidak valid');else distribution[L[q.a]]++;
  if(!q.why||q.o.some(o=>!norm9(q.why[o])))note('Alasan opsi belum lengkap');else reasonCount+=5;
  if(!Array.isArray(q.steps)||q.steps.length<2)note('Langkah pembahasan kurang');
  // Same visible question and answer alternatives, independent of answer ordering.
  const k=optNorm9(q.s+'|'+q.p+'|'+q.q)+'|'+q.o.map(optNorm9).sort().join('|');
  if(promptMap.has(k))note('Butir ganda atau konflik dengan #'+promptMap.get(k));promptMap.set(k,q.id);
  if(q.t==='Kata rujukan'&&q.group&&!(q.bankVersion>=18)&&(!norm9(q.p).includes('pertimbangan tersebut')||!q.p.includes('(6)')))note('Rujukan tidak tersedia pada teks');
  if(q.t==='Penyuntingan EYD V'&&(!q.p.includes('(1)')||!q.p.includes('(2)')))note('Nomor kalimat penyuntingan tidak lengkap');
  if(q.group){groupCount.add(q.group);families.add(q.group.split('-')[1]);for(const m of q.q.matchAll(/kalimat \((\d+)\)/gi))if(!q.p.includes('('+m[1]+')'))note('Nomor kalimat tidak ditemukan');}
  if(q.source)sources.add(q.source);
  if(by[q.s]!==undefined){by[q.s]++;types[q.s].add(q.t)}
 }
 return {total:bank.length,issues:issue,passed:bank.length-new Set(issue.map(x=>x.id)).size,distribution,by,topics:{PPU:types.PPU.size,PBM:types.PBM.size},families:families.size,groups:groupCount.size,reasonCount};
}
const qualityAudit9=auditBank9();
let qualityFlags9=read('quality-flags-v9',[]);if(!Array.isArray(qualityFlags9))qualityFlags9=[];
let flagOpen9=false;
function flagCurrent9(){flagOpen9=!flagOpen9;quiz()}
function saveFlag9(){
 if(!session||session.finished||page!=='quiz')return;
 const q=current(),category=$('quality-reason')?.value,note=($('quality-note')?.value||'').trim().slice(0,500);
 if(!category){toast('Pilih jenis masalah terlebih dahulu.');return}
 const sig=signature(q),entry={sig,category,note,question:{id:q.id??null,s:q.s,t:q.t,p:q.p,q:q.q,o:q.o,a:q.a,e:q.e,why:q.why},date:new Date().toISOString()};
 qualityFlags9=qualityFlags9.filter(x=>x.sig!==sig);qualityFlags9.unshift(entry);
 if(!write('quality-flags-v9',qualityFlags9)){toast('Penyimpanan lokal tidak tersedia.');return}
 flagOpen9=false;quiz();toast('Laporan tersimpan di browser.');
}
function removeFlag9(i){qualityFlags9.splice(i,1);write('quality-flags-v9',qualityFlags9);qualityPage9()}
function exportQuality9(){
 const payload={version:'9.0',audit:qualityAudit9,reports:qualityFlags9,notice:'Audit struktural otomatis; bukan sertifikasi kebenaran isi.'};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download='UTBK_Studio_Laporan_Kualitas.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function qualityPage9(){
 const a=qualityAudit9,fmt=n=>n.toLocaleString('id-ID');
 $('app').innerHTML=headerHtml('Audit kualitas / v9.0')+
 '<div class="setup-heading"><h1>Audit kualitas soal<span>.</span></h1><p>Hasil pemeriksaan otomatis katalog saat ini, serta catatan soal yang perlu ditinjau.</p></div>'+
 '<div class="learning-strip"><div><span>Butir diperiksa</span><strong>'+fmt(a.total)+'</strong></div><div><span>Lolos cek struktural</span><strong>'+fmt(a.passed)+'</strong></div><div><span>Teks dasar</span><strong>'+fmt(a.families)+'</strong></div><div><span>Alasan opsi</span><strong>'+fmt(a.reasonCount)+'</strong></div><div><span>Laporan lokal</span><strong>'+qualityFlags9.length+'</strong></div></div>'+
 '<section class="panel pad quality-audit"><h2>Pemeriksaan katalog</h2><p>'+(!a.issues.length?'Tidak ditemukan masalah pada pemeriksaan struktural yang dijalankan.':a.issues.length+' temuan terdeteksi. Perlu ditinjau.')+' Pemeriksaan meliputi ID, opsi unik, kunci, alasan, pembahasan, duplikasi tampilan, dan beberapa acuan kalimat.</p><div class="quality-grid"><div><h3>PPU</h3><strong>'+fmt(a.by.PPU)+'</strong><p>'+a.topics.PPU+' jenis materi</p></div><div><h3>PBM</h3><strong>'+fmt(a.by.PBM)+'</strong><p>'+a.topics.PBM+' jenis materi</p></div></div><h3>Distribusi posisi kunci</h3><div class="key-distribution">'+Object.entries(a.distribution).map(([k,v])=>'<div><span>'+k+' · '+fmt(v)+'</span><div class="bar"><i style="width:'+v/a.total*100+'%"></i></div></div>').join('')+'</div><p class="muted">Lolos cek struktural tidak berarti kebenaran isi setiap soal telah ditelaah ahli. Tingkat kesulitan tetap bersifat pedagogis, bukan standar statistik SNPMB.</p><button class="secondary" onclick="exportQuality9()">Unduh laporan JSON</button></section>'+
 '<section class="panel pad quality-audit"><h2>Soal yang kamu laporkan</h2><p>Laporan tersimpan pada browser ini; tidak dikirim ke server dan tidak otomatis mengubah kunci. Unduh dan bagikan jika ingin membahas perbaikannya.</p>'+
 (qualityFlags9.length?qualityFlags9.map((x,i)=>'<article class="quality-report"><div><b>'+e(x.category)+'</b><span> · '+e(x.question.s)+' / '+e(x.question.t)+'</span></div><p>'+e(x.question.q)+'</p>'+(x.note?'<p>'+e(x.note)+'</p>':'')+'<button class="tool" onclick="removeFlag9('+i+')">Hapus laporan</button></article>').join(''):'<p>Belum ada laporan. Gunakan tombol Laporkan soal ketika menemukan soal yang meragukan.</p>')+'</section>';
}
const quizBase9=quiz;
quiz=function(){quizBase9();if(page!=='quiz'||!session||session.finished)return;const q=current(),flagged=qualityFlags9.some(x=>x.sig===signature(q));let block='<div class="quality-inline"><button class="tool" onclick="flagCurrent9()">'+(flagged?'✓ Laporan tersimpan':'Laporkan soal')+'</button>'+(flagOpen9?'<div class="quality-form"><label for="quality-reason">Jenis masalah</label><select id="quality-reason"><option value="">Pilih kategori</option><option>Kunci jawaban diragukan</option><option>Lebih dari satu jawaban masuk akal</option><option>Soal atau bacaan tidak lengkap</option><option>Pembahasan kurang tepat</option><option>Ejaan / tata bahasa</option><option>Tingkat kesulitan kurang sesuai</option></select><label for="quality-note">Catatan (opsional)</label><textarea id="quality-note" maxlength="500" rows="3" placeholder="Tuliskan alasanmu"></textarea><div class="button-row"><button class="primary" onclick="saveFlag9()">Simpan laporan</button><button class="secondary" onclick="flagCurrent9()">Batal</button></div></div>':'')+'</div>'; $('app').innerHTML=$('app').innerHTML.replace('<div class="kbd">A–E pilih jawaban',block+'<div class="kbd">A–E pilih jawaban')};
const renderBase9=render;render=function(){if(page==='quality'){nav();qualityPage9()}else renderBase9()};
const navBase9=nav;nav=function(){navBase9();$('nav').innerHTML+='<button class="'+(page==='quality'?'active':'')+'" onclick="go(\'quality\')">Audit soal</button>'};
const jumpBase9=jump;jump=function(i){flagOpen9=false;jumpBase9(i)};
render();
