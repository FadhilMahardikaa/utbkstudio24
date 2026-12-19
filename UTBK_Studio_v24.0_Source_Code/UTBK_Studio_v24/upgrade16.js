/* v13–16: editorial practice, evidence-driven review, timed simulation and resilient UX.
   Core catalogue, question IDs and backup schema are retained for backward compatibility. */
const SNPMB27='https://files.snpmb.id/web2027/Informasi%20SNPMB%202027.pdf#page=23';
const allCurated16=CURATED16.flat();
const levels16={Mudah:'Mengenali konsep atau kaidah langsung',Sedang:'Menghubungkan unsur teks atau menerapkan kaidah',Sulit:'Menguji beberapa bukti, batas klaim, atau alternatif penyuntingan'};
const flagged16=q=>qualityFlags9.some(x=>x.sig===signature(q));
// Remove incidental intro variations when comparing independent lexical item patterns.
const coreCache16=new WeakMap();
const core16=q=>{let k=coreCache16.get(q);if(!k){k=q.s+'|'+q.t+'|'+norm9(q.q)+'|'+q.o.map(optNorm9).sort().join('|');coreCache16.set(q,k)}return k};
const lengthCue16=q=>q.o[q.a]?.length>1.7*(q.o.filter((_,i)=>i!==q.a).reduce((n,x)=>n+x.length,0)/4);
function audit16(){
 const stats={bank:bank.length,editorial:allCurated16.length,passes:0,issues:[],families:new Set(),topics:new Set(),byLevel:{Mudah:0,Sedang:0,Sulit:0},patterns:0};
 for(const q of [...bank,...allCurated16]){
  const issues=[];const choices=q.o.map(q.s==="PBM"?optNorm9:norm9);if(new Set(choices).size!==5)issues.push('Opsi ekuivalen setelah normalisasi');
  if(!q.why?.[q.o[q.a]]||!q.steps?.length)issues.push('Kunci tidak memiliki alasan');
  if(new Set(Object.values(q.why||{}).map(norm9)).size!==5)issues.push('Alasan opsi berulang');
  if(q.group){stats.families.add(q.group.split('-').slice(0,2).join('-'));for(const m of q.q.matchAll(/kalimat \((\d+)\)/gi))if(!q.p.includes('('+m[1]+')'))issues.push('Acuan kalimat tidak ditemukan')}
  if(lengthCue16(q))stats.patterns++;
  if(issues.length)stats.issues.push({id:q.id||q.code16,issue:issues.join('; ')});else stats.passes++;
  stats.topics.add(q.s+' / '+q.t);stats.byLevel[q.level]++;
 }
 return {...stats,families:stats.families.size,topics:stats.topics.size};
}
let auditResult16=null;
function getAudit16(){return auditResult16||=(audit16())}
function editorialSession16(sub='Campuran',theme='Semua tema'){
 const packs=CURATED16.filter(p=>(sub==='Campuran'||p[0].s===sub)&&(theme==='Semua tema'||p[0].theme===theme)&&!p.some(flagged16));
 if(!packs.length){toast('Tidak ada paket aktif untuk pilihan ini.');return}
 const used=new Set(records.slice(0,30).flatMap(h=>(h.attempts12||[]).map(a=>a.code16).filter(Boolean)));
 const fresh=packs.filter(p=>p.every(q=>!used.has(q.code16)));
 const candidates=fresh.length?fresh:packs;
 const chosen=sub==='Campuran'?[...['PPU','PBM'].map(s=>pick(candidates.filter(p=>p[0].s===s).length?candidates.filter(p=>p[0].s===s):packs.filter(p=>p[0].s===s))).filter(Boolean)]:[pick(candidates)];
 launch(chosen.flatMap(p=>p.map(shuffleQuestion)),'Paket editorial '+sub,'latihan',{editorial16:true});
}
function editorialPage16(){
 $('app').innerHTML=headerHtml('Paket editorial / Akademik')+'<section class="adaptive-hero"><div><span class="kicker">Latihan bacaan orisinal</span><h1>Paket analisis<span>.</span></h1><p>36 butir pada 12 paket PPU dan PBM. Setiap pilihan memiliki alasan yang dibuat khusus berdasarkan bacaan; bukan hasil penggantian nama. Tingkat kesulitan ditentukan secara pedagogis.</p><div class="button-row"><button class="primary" onclick="editorialSession16()">Mulai campuran 6 soal</button><button class="secondary" onclick="editorialSession16(\'PPU\')">PPU</button><button class="secondary" onclick="editorialSession16(\'PBM\')">PBM</button></div></div><div class="daily-card"><span>Paket editorial</span><strong>12</strong><span>6 tema · 3 soal per bacaan</span></div></section><div class="upgrade-grid editorial-grid16">'+[...new Set(allCurated16.map(q=>q.theme))].map((t,i)=>'<section class="panel pad"><h3>'+e(t)+'</h3><p>'+e(allCurated16.find(q=>q.theme===t).p.split(' (2)')[0].replace('(1) ',''))+'</p><div class="button-row"><button class="secondary" onclick="editorialSession16(\'PPU\',\''+t+'\')">PPU · 3 soal</button><button class="secondary" onclick="editorialSession16(\'PBM\',\''+t+'\')">PBM · 3 soal</button></div></section>').join('')+'</div><p class="muted">Disusun dan ditelaah internal, belum ditelaah independen oleh ahli bahasa. Rujukan: <a href="https://ejaan.kemendikdasmen.go.id/" target="_blank" rel="noopener">EYD V</a>, <a href="https://kbbi.kemendikdasmen.go.id/" target="_blank" rel="noopener">KBBI</a>, <a href="'+SNPMB27+'" target="_blank" rel="noopener">Paparan SNPMB 2027</a>.</p>';
}
// Measure dwell per question (including revisits) while quiz is visible. No account identifiers.
let clock16=null;
function flush16(){
 if(!clock16)return;
 const {s,i,at}=clock16;clock16=null;
 if(s.finished)return;
 const end=Math.min(Date.now(),s.limit?s.start+s.limit*1000:Infinity);
 s.time16||={};s.time16[i]=(s.time16[i]||0)+Math.max(0,end-at);
}
function startClock16(){
 if(page!=='quiz'||!session||session.finished||document.hidden)return;
 if(clock16?.s===session&&clock16.i===session.pos)return;
 flush16();clock16={s:session,i:session.pos,at:Date.now()};
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush16();else startClock16()});
const oldGo16=go;go=function(p){flush16();oldGo16(p);startClock16()};
const oldJump16=jump;jump=function(i){flush16();oldJump16(i);startClock16()};
function confidence16(v){if(!session||session.finished||!['ragu','yakin'].includes(v)||session.mode==='latihan'&&has(session.answers,session.pos))return;session.confidence16||={};session.confidence16[session.pos]=v;quiz()}
const oldQuiz16=quiz;
quiz=function(){
 oldQuiz16();if(page!=='quiz'||!session||session.finished)return;startClock16();
 const q=current(),i=session.pos,c=session.confidence16?.[i]||'';
 const editable=session.mode==='tryout'||!has(session.answers,i);
 const panel='<div class="confidence16"><span>'+ (q.curated16?'Paket editorial · ':'')+'Keyakinan jawaban (opsional)</span><div class="button-row">'+['ragu','yakin'].map(v=>'<button class="secondary '+(c===v?'active16':'')+'" aria-pressed="'+(c===v)+'" '+(!editable?'disabled':'')+' onclick="confidence16(\''+v+'\')">'+(v==='ragu'?'Masih ragu':'Yakin')+'</button>').join('')+'</div></div>';
 $('app').innerHTML=$('app').innerHTML.replace('<div class="quiz-actions">',panel+'<div class="quiz-actions">');
};
const oldAttempt16=attempt12;
attempt12=function(q,i,s=session){
 const a=oldAttempt16(q,i,s);if(!a)return a;
 const ms=(s.time16?.[i]||0)+(clock16?.s===s&&clock16.i===i?Math.max(0,Math.min(Date.now(),s.limit?s.start+s.limit*1000:Infinity)-clock16.at):0);
 return {...a,sec16:Math.min(86400,Math.round(ms/1000)),confidence16:s.confidence16?.[i]||null,...(q.code16?{code16:q.code16}:{})};
};
const oldFinish16=finish;
finish=function(force=false){
 if(!session||session.finished)return;
 const finalized=force||Object.keys(session.answers).length===session.qs.length;
 if(!finalized){oldFinish16(force);return}
 flush16();
 const s=session,limit=s.limit||null;
 const timings=s.qs.slice(0,s.adaptive12?s.frontier12+1:s.qs.length).map((q,i)=>[Math.min(86400,Math.round((s.time16?.[i]||0)/1000)),has(s.answers,i)?(s.answers[i]===q.a?1:0):-1]);
 oldFinish16(force);
 if(s.finished&&s.summary){s.summary.timing16=timings;s.summary.limit16=limit;s.summary.simulation16=!!s.official;s.summary.editorial16=!!s.editorial16;
 if(!write('history',records))toast('Detail waktu belum tersimpan: penyimpanan browser penuh.');
 if(page==='result')result();}
};
// Reconstruct review queue from persisted attempts. Restores and history resets update it automatically.
function review16(now=Date.now()){
 const groups=new Map(AD_KEYS.map(k=>[k,[]]));
 for(const h of records.slice().reverse())for(const a of h.attempts12||[])if(groups.has(a.key))groups.get(a.key).push(a);
 return [...groups].map(([key,as])=>{
  const last=as.at(-1),n=as.length,recent=as.slice(-12);
  const grouped=new Map();for(const a of as){const day=dayKey12(a.at),prev=grouped.get(day)||[];prev.push(a);grouped.set(day,prev)}
  let streak=0;for(const batch of [...grouped.values()].reverse()){if(batch.every(a=>a.ok&&!a.help&&a.confidence16!=='ragu'))streak++;else break}
  const days=[1,1,3,7,14,30][Math.min(5,streak)],due=last?Date.parse(last.at)+days*86400000:null;
  const wrong=recent.filter(a=>!a.ok).length,ragu=recent.filter(a=>a.confidence16==='ragu').length,assisted=recent.filter(a=>a.help).length,overconf=recent.filter(a=>!a.ok&&a.confidence16==='yakin').length;
  const acc=recent.length?Math.round(recent.filter(a=>a.ok&&!a.help&&a.confidence16!=='ragu').length/recent.length*100):null;
  return {key,s:key.split(' · ')[0],topic:key.split(' · ')[1],n,days,due,ready:due!==null&&due<=now,wrong,ragu,assisted,overconf,acc,priority:n?100-acc+overconf*12+(due<=now?35:0):60};
 }).sort((a,b)=>Number(b.ready)-Number(a.ready)||b.priority-a.priority||a.key.localeCompare(b.key,'id'));
}
function reviewStart16(key=null){
 const rows=review16().filter(r=>key?r.key===key:r.ready);
 if(!rows.length){toast('Belum ada materi jatuh tempo. Pilih topik untuk latihan lebih awal.');return}
 const qs=[],used=new Set(),recent=new Set(records.slice(0,20).flatMap(h=>(h.attempts12||[]).map(a=>a.qid||a.code16)));
 for(const row of rows.slice(0,4)){
  const level=row.acc===null||row.acc<50?'Mudah':row.acc<80?'Sedang':'Sulit';
  const pool=[...allCurated16.filter(q=>q.s===row.s&&q.t===row.topic),...bank.filter(q=>q.s===row.s&&q.t===row.topic)].filter(q=>!flagged16(q));
  const sorted=mix(pool).sort((a,b)=>Number(recent.has(a.id||a.code16))-Number(recent.has(b.id||b.code16))||Number(b.level===level)-Number(a.level===level)||Number(!!b.curated16)-Number(!!a.curated16));
  for(const q of sorted.filter(q=>!used.has(signature(q))).slice(0,3)){used.add(signature(q));qs.push(shuffleQuestion(q))}
 }
 if(qs.length)launch(qs,'Pengulangan terjadwal','latihan',{review16:true});else toast('Tidak ada soal aktif yang sesuai.');
}
function reviewPage16(){
 const rows=review16(),due=rows.filter(r=>r.ready),studied=rows.filter(r=>r.n);
 const patterns=[['Salah meski yakin','overconf','Periksa asumsi dan cari bukti sebelum memilih.'],['Jawaban ragu','ragu','Bandingkan dua opsi terkuat dan jelaskan bedanya.'],['Menggunakan bantuan','assisted','Ulangi tanpa petunjuk agar kemampuan mandiri terukur.'],['Jawaban salah','wrong','Latih topik dengan soal berbeda, bukan menghafal kunci.']];
 $('app').innerHTML=headerHtml('Pengulangan / Analisis belajar')+'<section class="adaptive-hero"><div><span class="kicker">Jadwal pengulangan</span><h1>Ingat lebih lama<span>.</span></h1><p>Materi dijadwalkan ulang dalam 1, 3, 7, 14, atau 30 hari menurut rangkaian hari belajar dengan jawaban mandiri. Banyak jawaban pada hari yang sama tidak langsung menaikkan interval. Ragu, salah, atau memakai bantuan kembali ke interval 1 hari.</p><button class="primary" '+(!due.length?'disabled':'')+' onclick="reviewStart16()">Latih '+due.length+' topik jatuh tempo</button></div><div class="daily-card"><span>Siap diulang</span><strong>'+due.length+'</strong><span>'+studied.length+' topik pernah diuji</span></div></section><div class="upgrade-grid">'+patterns.map(([name,k,adv])=>'<section class="panel pad"><h3>'+name+'</h3><strong class="metric16">'+rows.reduce((n,r)=>n+r[k],0)+'</strong><p>'+adv+'</p></section>').join('')+'</div><section class="panel pad upgrade-section"><h2>Jadwal per topik</h2><p>Analisis dari maksimal 12 jawaban terbaru per topik; kategori dapat tumpang tindih. Data lama tanpa keyakinan tidak dianggap ragu.</p>'+rows.map(r=>'<div class="review-row16"><div><strong>'+e(r.topic)+'</strong><p>'+e(r.s)+' · '+(r.n?r.n+' percobaan · '+r.acc+'% mandiri tanpa ragu':'Belum diuji')+'</p><small>'+ (r.due===null?'Mulai latihan untuk membuat jadwal':r.ready?'Jatuh tempo':'Ulang '+new Date(r.due).toLocaleDateString('id-ID'))+'</small></div><button class="secondary" onclick="reviewStart16(AD_KEYS['+AD_KEYS.indexOf(r.key)+'])">'+(r.ready?'Ulang sekarang':'Latih topik')+'</button></div>').join('')+'</section>';
}
function buildSimulation16(sub){
 const recent=new Set(records.slice(0,30).flatMap(h=>(h.attempts12||[]).map(a=>a.qid||a.code16)));
 const packs=CURATED16.filter(p=>p[0].s===sub&&!p.some(flagged16));
 const ordered=mix(packs).sort((a,b)=>a.filter(q=>recent.has(q.code16)).length-b.filter(q=>recent.has(q.code16)).length);
 const freshEditorial=ordered.filter(p=>p.every(q=>!recent.has(q.code16)));
 const blocks=freshEditorial.slice(0,2).map(p=>p.map(shuffleQuestion));
 const others=mix(packIndex8[sub]).filter(p=>!p.some(flagged16)).sort((a,b)=>a.filter(q=>recent.has(q.id)).length-b.filter(q=>recent.has(q.id)).length);
 const familyUsed=new Set();for(const p of others){const family=p[0].group.split('-')[1];if(familyUsed.has(family))continue;familyUsed.add(family);blocks.push(p.map(shuffleQuestion));if(blocks.length>=3)break}
 const chosen=blocks.flat(),count=Object.fromEntries(LEVELS.map(l=>[l,chosen.filter(q=>q.level===l).length])),targets={Mudah:6,Sedang:8,Sulit:6};
 const topicCount={};for(const q of chosen)topicCount[q.t]=(topicCount[q.t]||0)+1;
 const used=new Set(chosen.map(signature)),usedCore=new Set(chosen.map(core16));
 const recentCore=new Set(bank.filter(q=>recent.has(q.id)).map(core16));
 const pool=mix(bank.filter(q=>q.s===sub&&!q.group&&!flagged16(q)));
 while(chosen.length<20){
  const level=LEVELS.slice().sort((a,b)=>(targets[b]-count[b])-(targets[a]-count[a]))[0];
  const eligible=pool.filter(q=>!used.has(signature(q))),levelPool=eligible.filter(q=>q.level===level);
  const broad=levelPool.length?levelPool:eligible;const diverse=broad.filter(q=>!usedCore.has(core16(q)));const candidates=diverse.length?diverse:broad;if(!candidates.length)break;
  candidates.sort((a,b)=>Number(recentCore.has(core16(a)))-Number(recentCore.has(core16(b)))||Number(recent.has(a.id))-Number(recent.has(b.id))||(topicCount[a.t]||0)-(topicCount[b.t]||0)||Number(lengthCue16(a))-Number(lengthCue16(b)));
  const q=shuffleQuestion(candidates[0]);chosen.push(q);count[q.level]++;topicCount[q.t]=(topicCount[q.t]||0)+1;used.add(signature(q));usedCore.add(core16(q));blocks.push([q]);
 }
 return mix(blocks).flat();
}
simulation8=function(sub){
 if(!['PPU','PBM'].includes(sub))return;
 const qs=buildSimulation16(sub);
 if(qs.length!==20){toast('Paket 20 soal belum lengkap.');return}
 launch(qs,sub,'tryout',{limit:sub==='PPU'?900:1500,official:true});
};
function readiness16(){
 return ['PPU','PBM'].map(s=>{
  const list=records.filter(h=>h.simulation16&&h.s===s&&h.total===20).slice(0,3);
  const n=list.length,acc=n?Math.round(list.reduce((a,h)=>a+h.correct,0)/(n*20)*100):null,completion=n?Math.round(list.reduce((a,h)=>a+h.answered,0)/(n*20)*100):null;
  return {s,n,acc,completion,status:n<3?'Data belum cukup':acc>=prefs12.target&&completion>=90?'Target latihan tercapai':'Perlu penguatan'};
 });
}
function readyHtml16(){
 return '<section class="panel pad upgrade-section"><h2>Evaluasi kesiapan latihan</h2><p>Rata-rata maksimal 3 simulasi 20 soal terbaru per subtes; status membutuhkan minimal 3 sesi. Target '+prefs12.target+'% benar dan 90% terisi. Bukan skor IRT atau prediksi kelulusan.</p><div class="upgrade-grid">'+readiness16().map(r=>'<div class="review-card16"><h3>'+r.s+' · '+e(r.status)+'</h3><p>'+r.n+'/3 sesi · '+(r.acc===null?'Belum ada data':r.acc+'% benar · '+r.completion+'% terisi')+'</p><button class="secondary" onclick="simulation8(\''+r.s+'\')">Mulai simulasi</button></div>').join('')+'</div></section>';
}
function timingHtml16(h){
 if(!h.timing16?.length)return '';
 const avg=out=>{const rows=h.timing16.filter(v=>v[1]===out&&(v[0]>0||out!==-1));return rows.length?Math.round(rows.reduce((a,v)=>a+v[0],0)/rows.length)+' dtk':'—'};
 const vals=h.timing16,base=h.limit16?h.limit16/h.total:null,slow=base?vals.filter(([t])=>t>base).length:0,sum=vals.reduce((a,[t])=>a+t,0),empty=vals.filter(v=>v[1]===-1).length;
 return '<section class="panel pad upgrade-section"><h2>Analisis waktu per soal</h2><div class="upgrade-grid"><div><span>Rata-rata soal dikunjungi</span><strong class="metric16">'+Math.round(sum/Math.max(1,vals.filter(([t,out])=>t>0||out!==-1).length))+' dtk</strong></div><div><span>Soal kosong</span><strong class="metric16">'+empty+'</strong></div><div><span>'+(base?'Melebihi patokan '+Math.round(base)+' dtk':'Durasi aktif total')+'</span><strong class="metric16">'+(base?slow+' soal':sum+' dtk')+'</strong></div></div><div class="pace-grid16">'+vals.map(([t,out],i)=>'<div class="pace-item16"><span>Soal '+(i+1)+'</span><div class="bar"><i class="'+(out===1?'pace-good':out===0?'pace-bad':'pace-empty')+'" style="width:'+Math.min(100,Math.max(3,t/Math.max(1,base||Math.max(...vals.map(v=>v[0])))*100))+'%"></i></div><b>'+t+' dtk · '+(out===1?'Benar':out===0?'Salah':'Kosong')+'</b></div>').join('')+'</div><p>Rata-rata jawaban benar: '+avg(1)+' · salah: '+avg(0)+' · kosong yang dikunjungi: '+avg(-1)+'.</p><p>Waktu aktif termasuk kunjungan ulang, tidak termasuk saat tab tersembunyi. Patokan per soal adalah durasi sesi dibagi jumlah soal, bukan batas wajib tiap soal.</p></section>';
}
const oldResult16=result;result=function(){oldResult16();if(session?.summary?.timing16){const block=timingHtml16(session.summary)+ (session.summary.simulation16?readyHtml16():'');$('app').innerHTML=$('app').innerHTML.replace('<section class="review">',block+'<section class="review">')}};
const oldQuality16=qualityPage9;qualityPage9=function(){oldQuality16();const a=getAudit16();
 $('app').innerHTML+= '<section class="panel pad upgrade-section"><h2>Audit akademik v13–16</h2><p>'+a.bank.toLocaleString('id-ID')+' soal katalog tetap + '+a.editorial+' soal editorial. '+a.passes.toLocaleString('id-ID')+' lolos pemeriksaan tambahan; '+a.issues.length+' butir perlu ditinjau berdasarkan sinyal otomatis. Sinyal bukan vonis kesalahan kunci. Simulasi mengutamakan keragaman pola, mengurangi pengulangan, dan menurunkan prioritas opsi dengan petunjuk panjang kunci.</p><p>'+a.patterns.toLocaleString('id-ID')+' butir memiliki kunci lebih panjang dari 1,7 kali rata-rata pengecoh — sinyal potensi tebakan, bukan bukti salah.</p><details><summary>Rincian temuan (maksimal 30)</summary>'+a.issues.slice(0,30).map(x=>'<p>'+e(x.id)+': '+e(x.issue)+'</p>').join('')+'</details><h3>Standar tingkat kesulitan</h3>'+Object.entries(levels16).map(([k,v])=>'<p><b>'+k+'</b> — '+v+'</p>').join('')+'<p>36 soal editorial memiliki alasan spesifik; katalog 10.000 belum divalidasi individual oleh ahli. Soal yang dilaporkan dikecualikan dari simulasi dan pengulangan terjadwal.</p><button class="primary" onclick="go(\'editorial16\')">Buka paket editorial</button></section>';
};
const oldPractice16=practice;practice=function(){oldPractice16();$('app').innerHTML=$('app').innerHTML.replace('20 soal per subtes, jadwal 2026 sebagai acuan waktu. Koreksi setelah waktu habis atau sesi dikumpulkan.','SNPMB 2027 mengonfirmasi 20 soal per subtes. Waktu latihan: PPU 15 menit, PBM 25 menit (acuan kerangka sebelumnya). Paket memadukan bacaan editorial, kelompok bacaan, dan soal singkat; koreksi di akhir.').replace('Kerangka resmi SNPMB</a>','Kerangka resmi SNPMB</a> · <a href="'+SNPMB27+'" target="_blank" rel="noopener">Paparan 2027</a>').replace('<div class="setup-layout">','<section class="adaptive-callout compact"><div><h3>Paket editorial</h3><p>Bacaan orisinal dengan alasan khusus tiap pilihan.</p></div><button class="secondary" onclick="go(\'editorial16\')">Buka paket</button></section>'+readyHtml16()+'<div class="setup-layout">')};
const oldPlan16=personalPage12;personalPage12=function(){oldPlan16();const n=review16().filter(r=>r.ready).length;$('app').innerHTML+='<section class="panel pad upgrade-section"><h2>Pengulangan terjadwal</h2><p>'+n+' topik jatuh tempo. Jadwal dan rekomendasi menggunakan bukti jawaban terbaru serta keyakinan.</p><button class="primary" onclick="go(\'review16\')">Buka jadwal dan pola kesalahan</button></section>'};
const oldAnalytics16=analytics12;analytics12=function(){oldAnalytics16();$('app').innerHTML+=readyHtml16()+'<section class="panel pad upgrade-section"><h2>Pola kesalahan</h2><p>Bedakan kurang konsep, bantuan, jawaban ragu, dan kesalahan dengan keyakinan tinggi.</p><button class="secondary" onclick="go(\'review16\')">Analisis dan ulang topik</button></section>'};
// Do not infer a weak topic from unanswered items in the old aggregate.
recommendations=function(){const row=review16().find(r=>r.n&&r.acc<prefs12.target);return row?{key:row.key,pct:row.acc}:null};
const oldDashboard16=dashboard;dashboard=function(){oldDashboard16();const rec=recommendations();if(rec)$('app').innerHTML=$('app').innerHTML.replace('onclick="quickStart(true)"','onclick="reviewStart16(AD_KEYS['+AD_KEYS.indexOf(rec.key)+'])"').replace(' · akurasi '+rec.pct+'%',' · mandiri tanpa ragu '+rec.pct+'%');const n=review16().filter(r=>r.ready).length;$('app').innerHTML=$('app').innerHTML.replace('<div class="path-grid">','<div class="upgrade-grid upgrade-section"><section class="panel pad"><h3>Paket editorial</h3><p>36 soal dengan bacaan dan pengecoh yang disusun khusus.</p><button class="primary" onclick="go(\'editorial16\')">Latihan bacaan</button></section><section class="panel pad"><h3>Ulang terjadwal</h3><p>'+n+' topik jatuh tempo · analisis pola kesalahan</p><button class="secondary" onclick="go(\'review16\')">Lihat jadwal</button></section></div><div class="path-grid">')};
const oldNav16=nav;nav=function(){oldNav16();$('nav').innerHTML+=[['editorial16','Paket editorial'],['review16','Ulang terjadwal']].map(([p,l])=>'<button class="'+(page===p?'active':'')+'" onclick="go(\''+p+'\')">'+l+'</button>').join('')};
const oldRender16=render;render=function(){if((page==='result'||page==='quiz')&&!session)page='dashboard';if(page==='review16'||page==='editorial16'){nav();(page==='review16'?reviewPage16:editorialPage16)()}else oldRender16()};
render();
