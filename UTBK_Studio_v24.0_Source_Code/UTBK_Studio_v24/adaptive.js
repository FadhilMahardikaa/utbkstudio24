/* v10–12 — adaptive practice, transparent evidence and personal planning. */
const AD_KEYS=Object.entries(curriculumTopics).flatMap(([s,ts])=>ts.map(t=>s+' · '+t));
const AD_DEFAULT={focus:'Campuran',daily:10,target:80,minutes:15};
let prefs12={...AD_DEFAULT,...read('plan-v12',{})};
let analysisFilter12='Campuran', adCount12=10, adFocus12='Campuran';
const adLevels=LEVELS;
const adPool=new Map();
for(const q of bank){const key=q.s+' · '+q.t+'|'+q.level;let arr=adPool.get(key);if(!arr)adPool.set(key,arr=[]);arr.push(q)}
function dayKey12(date=new Date()){const d=new Date(date);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function uid12(){return typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
function evidence12(extra=[]){
 const by=Object.fromEntries(AD_KEYS.map(k=>[k,[]]));
 const history=records.slice().reverse();
 for(const h of history)for(const item of h.attempts12||[])if(by[item.key])by[item.key].push(item);
 for(const a of extra)if(by[a.key])by[a.key].push(a);
 return AD_KEYS.map(key=>{
   const all=by[key],recent=all.slice(-20),n=recent.length,correct=recent.filter(a=>a.ok).length,solo=recent.filter(a=>a.ok&&!a.help).length;
   let pct=n?Math.round(correct/n*100):null, independent=n?Math.round(solo/n*100):null;
   let level=1;if(n>=2){if(independent<50)level=0;else if(n>=4&&independent>=80)level=2;}
   let last=recent.at(-1),run=0;
   for(let i=recent.length-1;i>=0&&recent[i].ok&&!recent[i].help;i--)run++;
   let due=last?new Date(new Date(last.at).getTime()+86400000*(last.ok&&!last.help?Math.min(14,Math.pow(2,Math.min(run,3))):1)).getTime():null;
   let status=!n?'Belum diuji':n<5?'Data awal':independent>=prefs12.target?'Kuat':'Perlu latihan';
   return {key,s:key.split(' · ')[0],topic:key.split(' · ')[1],n,all:all.length,pct,independent,level,due,status,last,priority:!n?72:n<5?65+(100-independent)*.3:100-independent+(due<=Date.now()?20:0)};
 }).sort((a,b)=>b.priority-a.priority||a.n-b.n||a.key.localeCompare(b.key,'id'));
}
function attempt12(q,i,sessionRef=session){const a=sessionRef.answers[i];if(a===undefined)return null;const tool=sessionRef.tools?.[i];return {key:q.s+' · '+q.t,qid:q.bankVersion>=18?null:q.id||null,level:q.level||'Mudah',ok:a===q.a,help:!!(tool?.hintUsed||tool?.hint||tool?.eliminationUsed||tool?.eliminated?.length),at:new Date().toISOString()}}
function currentEvidence12(){return session?.qs.map((q,i)=>attempt12(q,i)).filter(Boolean)||[]}
function focusList12(rows,focus){return rows.filter(x=>focus==='Campuran'||x.s===focus)}
function levelShift12(level,attempts){
 if(attempts.length<2)return level;
 const two=attempts.slice(-2);
 if(two.every(x=>x.ok&&!x.help))return Math.min(2,level+1);
 if(two.every(x=>!x.ok))return Math.max(0,level-1);
 return level;
}
function nextAdaptive12(focus,prior=[],chosen=[],forcedKey=null,levelOverride=null){
 const rows=focusList12(evidence12(prior),focus),used=new Set(chosen.map(signature));
 const recentIds=new Set(records.slice(0,40).flatMap(h=>(h.attempts12||[]).map(a=>a.code16||a.qid)).filter(Boolean));
 const counts={};for(const q of chosen){const key=q.s+' · '+q.t;counts[key]=(counts[key]||0)+1}
 const rank=rows.filter(x=>!forcedKey||x.key===forcedKey).map(x=>({...x,rank:x.priority-(counts[x.key]||0)*32})).sort((a,b)=>b.rank-a.rank||a.n-b.n);
 // Balance PPU and PBM where no specific focus was selected.
 if(focus==='Campuran'&&!forcedKey&&chosen.length){const pp=chosen.filter(q=>q.s==='PPU').length;const pb=chosen.length-pp;if(pp!==pb){const small=pp<pb?'PPU':'PBM';rank.sort((a,b)=>(b.s===small)-(a.s===small)||b.rank-a.rank)}}
 // Try the desired level across all candidate topics before falling back.
 const tryRows=(offset)=>{for(const row of rank){
  const lv=(levelOverride??row.level)+offset;if(lv<0||lv>2)continue;
  const pool=(adPool.get(row.key+'|'+adLevels[lv])||[]).filter(q=>!used.has(signature(q))&&(typeof flagged16!=='function'||!flagged16(q)));
  if(!pool.length)continue;
  const fresh=pool.filter(q=>!recentIds.has(q.code16||q.id)),source=fresh.length?fresh:pool;
  const independent=source.filter(q=>!q.group||!chosen.some(c=>c.group?.split('-').slice(0,2).join('-')===q.group.split('-').slice(0,2).join('-')));
  return shuffleQuestion(pick(independent.length?independent:source));
 }return null};
 for(const offset of [0,-1,1,-2,2]){const found=tryRows(offset);if(found)return found}

 return null;
}
function suggestedCount12(){const remaining=Math.max(5,prefs12.daily-daily12().today.answered);return Math.min(30,Math.max(5,Math.min(remaining,Math.floor(prefs12.minutes/1.5))))}
function startAdaptive12(focus=prefs12.focus,count=suggestedCount12(),forced=null,diagnostic=false){
 
 count=Math.max(5,Math.min(30,Number(count)||10));if(!['Campuran','PPU','PBM'].includes(focus))focus='Campuran';
 const qs=[];for(let i=0;i<count;i++){const q=nextAdaptive12(focus,[],qs,forced,diagnostic?1:null);if(!q)break;qs.push(q)}
 if(!qs.length){toast('Tidak ada soal untuk materi ini.');return}
 launch(qs,diagnostic?'Diagnostik awal':'Latihan adaptif','latihan',{adaptive12:true,focus12:focus,forced12:forced,frontier12:0,level12:adLevels.indexOf(qs[0].level),decision12:diagnostic?'Tingkat sedang sebagai titik awal diagnostik.':'Tingkat awal berdasarkan rekam latihan.',diagnostic12:diagnostic});
}
function adaptiveNext12(i){
 if(i<=session.frontier12)return true;
 if(i!==session.frontier12+1||!has(session.answers,session.frontier12)){toast('Jawab soal aktif sebelum membuka soal berikutnya.');return false}
 const prior=currentEvidence12(),before=session.level12,after=levelShift12(before,prior);
 // Shift only at two-answer checkpoints, to avoid counting the same evidence twice.
 const level=prior.length%2===0?after:before;
 const q=nextAdaptive12(session.focus12,prior,session.qs.slice(0,i),session.forced12,level);
 if(!q)return false;
 session.qs[i]=q;session.frontier12=i;session.level12=adLevels.indexOf(q.level);
 session.decision12=session.level12>before?(level>before?'Dua jawaban mandiri benar: tingkat dinaikkan.':'Soal pada tingkat yang dituju tidak tersedia; tingkat disesuaikan.'):session.level12<before?(level<before?'Dua jawaban salah: tingkat diturunkan untuk menguatkan fondasi.':'Soal pada tingkat yang dituju tidak tersedia; tingkat disesuaikan.'):'Tingkat dipertahankan; topik dipilih sesuai kebutuhan dan ketersediaan soal.';
 return true;
}
const jumpBefore12=jump;
jump=function(i){if(!session||session.finished||i<0||i>=session.qs.length)return;if(session.adaptive12&&!adaptiveNext12(i))return;jumpBefore12(i)};
const moveBefore12=moveNext;
moveNext=function(){if(session?.adaptive12&&!has(session.answers,session.pos)){toast('Periksa jawaban terlebih dahulu.');return}moveBefore12()};
const hintBefore12=toggleHint;
toggleHint=function(){const t=toolsFor();if(!t.hint)t.hintUsed=true;hintBefore12()};
const crossBefore12=crossOption;
crossOption=function(i){toolsFor().eliminationUsed=true;crossBefore12(i)};
const finishBefore12=finish;
finish=function(force=false){
 if(!session||session.finished)return;
 const answered=Object.keys(session.answers).length;
 if(!force&&answered<session.qs.length){const old=session;askStudy12('Selesaikan sesi?','Masih ada '+(session.qs.length-answered)+' soal kosong. Jawaban akan dikumpulkan.','Selesaikan sesi',()=>{if(session===old&&!session.finished)finish(true)});return}
 // Only examined questions count as mastery evidence. Preserve raw percentage from original result.
 const original=session.qs;const attempts=currentEvidence12();
 // Unrevealed adaptive placeholders are not put into mistake list.
 if(session.adaptive12){session.qs=original.slice(0,session.frontier12+1)}
 finishBefore12(true);
 session.summary.attempts12=attempts;session.summary.id12=uid12();
 session.summary.adaptive12=!!session.adaptive12;session.summary.diagnostic12=!!session.diagnostic12;
 session.summary.planned12=original.length;
 write('history',records); if(page==='result')result();
};
function daily12(){
 const today=dayKey12(),days=[];for(let i=6;i>=0;i--){let d=new Date();d.setDate(d.getDate()-i);let k=dayKey12(d);const list=records.filter(h=>dayKey12(h.date)===k);days.push({k,label:d.toLocaleDateString('id-ID',{weekday:'short'}),answered:list.reduce((s,h)=>s+h.answered,0),correct:list.reduce((s,h)=>s+h.correct,0)})}
 return {today:days.at(-1),days};
}
function plan12(){
 const rows=focusList12(evidence12(),prefs12.focus), due=rows.filter(r=>r.due!==null&&r.due<=Date.now()),pr=rows.find(r=>r.n>=5&&r.independent<prefs12.target)||rows.find(r=>r.n>0&&r.independent<prefs12.target)||rows.find(r=>!r.n)||rows[0];
 const today=daily12().today,goal=Math.max(0,prefs12.daily-today.answered);
 return {rows,due,pr,today,goal,coverage:rows.filter(r=>r.n>0).length};
}
function setPrefs12(k,v){if(k==='focus'&&['Campuran','PPU','PBM'].includes(v))prefs12.focus=v;else if(k==='daily'&&[5,10,15,20,30].includes(+v))prefs12.daily=+v;else if(k==='target'&&[70,80,90].includes(+v))prefs12.target=+v;else if(k==='minutes'&&[10,15,20,30,45].includes(+v))prefs12.minutes=+v;write('plan-v12',prefs12);personalPage12()}
function focused12(i){const row=evidence12()[i];if(row)startAdaptive12(row.s,Math.min(prefs12.daily,10),row.key)}
function keyedStart12(key){if(!AD_KEYS.includes(key))return;startAdaptive12(key.split(' · ')[0],Math.min(prefs12.daily,10),key)}
function focusBtn12(r,label='Latih materi'){const index=AD_KEYS.indexOf(r.key);return '<button class="secondary" onclick="keyedStart12(AD_KEYS['+index+'])">'+label+'</button>'}
function diagnostic12(){startAdaptive12(prefs12.focus,Math.min(15,Math.max(10,prefs12.daily)),null,true)}
function personalPage12(){
 const p=plan12(),max=prefs12.daily,progress=Math.min(100,Math.round(p.today.answered/max*100)),r=p.pr;
 $('app').innerHTML=headerHtml('Rencana / Belajar personal')+
 '<section class="adaptive-hero"><div><span class="kicker">Pembelajaran personal</span><h1>Rencana belajarmu<span>.</span></h1><p>Prioritas diperbarui dari jawaban yang benar-benar dikerjakan. Atur target sesuai waktumu.</p><div class="button-row"><button class="primary" onclick="startAdaptive12()">Mulai latihan adaptif</button><button class="secondary" onclick="diagnostic12()">Diagnostik awal</button></div></div><div class="daily-card"><span>Target hari ini</span><strong>'+p.today.answered+' <small>/ '+max+' soal</small></strong><div class="progress-track"><i style="width:'+progress+'%"></i></div><p>'+(p.goal?'Tersisa '+p.goal+' soal sesuai targetmu.':'Target harian tercapai. Istirahat atau lanjut jika ingin.')+'</p></div></section>'+
 '<div class="personal-layout"><div class="panel pad plan-panel"><h2>Jalur belajar hari ini</h2><div class="plan-step"><div class="step-symbol">◎</div><div><h3>'+e(r?.topic||'Diagnostik')+'</h3><p>'+(!r?.n?'Materi belum diuji. Ambil sampel soal untuk mengenal kemampuanmu.':'Akurasi mandiri '+r.independent+'% dari '+r.n+' jawaban terbaru. Latih konsep ini dengan soal lain.')+'</p>'+(r?focusBtn12(r):'')+'</div></div><div class="plan-step"><div class="step-symbol">↻</div><div><h3>Pengulangan terjadwal</h3><p>'+p.due.length+' materi mencapai jadwal tinjauan. Ulangi materi untuk membantu mengingat.</p>'+(p.due.length?focusBtn12(p.due[0],'Tinjau '+e(p.due[0].topic)):'<button class="secondary" onclick="go(\'rules\')">Pelajari kartu materi</button>')+'</div></div><div class="plan-step"><div class="step-symbol">◷</div><div><h3>Latihan campuran</h3><p>Sesi dengan kesulitan menyesuaikan hasil, tanpa batas waktu wajib. Rencana waktu belajar '+prefs12.minutes+' menit · rekomendasi '+suggestedCount12()+' soal.</p><button class="secondary" onclick="startAdaptive12()">Mulai sesi</button></div></div></div><aside class="panel pad plan-settings"><h2>Preferensi</h2><label>Fokus subtes<select onchange="setPrefs12(\'focus\',this.value)">'+['Campuran','PPU','PBM'].map(v=>opt(v,prefs12.focus)).join('')+'</select></label><label>Target soal per hari<select onchange="setPrefs12(\'daily\',this.value)">'+[5,10,15,20,30].map(v=>opt(v,prefs12.daily,v+' soal')).join('')+'</select></label><label>Target akurasi mandiri<select onchange="setPrefs12(\'target\',this.value)">'+[70,80,90].map(v=>opt(v,prefs12.target,v+'%')).join('')+'</select></label><label>Waktu yang tersedia<select onchange="setPrefs12(\'minutes\',this.value)">'+[10,15,20,30,45].map(v=>opt(v,prefs12.minutes,v+' menit')).join('')+'</select></label><p class="tiny">Target dapat diubah kapan saja dan bukan kewajiban harian. Estimasi waktu bukan batas pengerjaan.</p></aside></div>'+
 '<div class="panel pad plan-coverage"><div><h3>Cakupan materi</h3><p>'+p.coverage+' dari '+p.rows.length+' topik memiliki bukti jawaban. Materi tanpa data tidak disebut lemah.</p></div><button class="secondary" onclick="go(\'analytics\')">Lihat peta kemampuan</button></div>';
}
function selectedAdaptive12(k,v){if(k==='count')adCount12=+v;else adFocus12=v;adaptivePage12()}
function adaptivePage12(){
 let rows=focusList12(evidence12(),adFocus12),n=rows.filter(r=>r.n).length;
 $('app').innerHTML=headerHtml('Latihan / Adaptif')+'<section class="adaptive-hero"><div><span class="kicker">Adaptive learning</span><h1>Latihan yang menyesuaikanmu<span>.</span></h1><p>Dua jawaban mandiri benar berturut-turut pada titik evaluasi menaikkan tingkat; dua jawaban salah menurunkannya. Materi diprioritaskan dari bukti jawaban dan cakupan.</p></div><div class="daily-card"><span>Topik teruji</span><strong>'+n+' <small>/ '+rows.length+'</small></strong><div class="progress-track"><i style="width:'+Math.round(n/rows.length*100)+'%"></i></div><p>'+(n?'Berdasarkan sesi yang selesai.':'Sesi pertama mengutamakan tingkat sedang jika tersedia.')+'</p></div></section><div class="personal-layout"><section class="panel pad plan-settings"><h2>Susun sesi adaptif</h2><label>Fokus<select onchange="selectedAdaptive12(\'focus\',this.value)">'+['Campuran','PPU','PBM'].map(v=>opt(v,adFocus12)).join('')+'</select></label><label>Jumlah soal<select onchange="selectedAdaptive12(\'count\',this.value)">'+[5,10,15,20,30].map(v=>opt(v,adCount12,v+' soal')).join('')+'</select></label><button class="primary" onclick="startAdaptive12(adFocus12,adCount12)">Mulai sesi adaptif</button><p>Soal berikutnya dipilih setelah jawaban diperiksa. Soal sebelumnya tetap tersimpan untuk ditinjau.</p></section><section class="panel pad"><h2>Bagaimana sistem memilih soal?</h2><ol class="explain-steps"><li>Topik yang belum diuji mendapat kesempatan; materi dengan bukti kelemahan diprioritaskan.</li><li>Koreksi benar, salah, serta penggunaan bantuan menjadi bukti penguasaan. Soal kosong tidak dihitung sebagai bukti.</li><li>Kesulitan menyesuaikan setiap dua jawaban. Jika suatu topik tidak punya level yang dituju, gunakan level tersedia.</li></ol><p class="tiny">Algoritme heuristik, bukan AI generatif atau psikometri IRT.</p></section></div>';
}
function chart12(days){const m=Math.max(prefs12.daily,...days.map(d=>d.answered),1);return '<div class="week-chart" aria-label="Soal dijawab selama 7 hari">'+days.map(d=>'<div class="week-item"><b>'+d.answered+'</b><div class="week-track"><i style="height:'+d.answered/m*100+'%"></i></div><span>'+e(d.label)+'</span><small>'+e(d.k.slice(5))+'</small></div>').join('')+'</div>'}
function analytics12(){
 let rows=focusList12(evidence12(),analysisFilter12),summary=totals(),p=daily12(),attempts=records.flatMap(r=>r.attempts12||[]),accuracy=summary.answered?Math.round(summary.correct/summary.answered*100)+'%':'—',solo=attempts.length?Math.round(attempts.filter(a=>a.ok&&!a.help).length/attempts.length*100)+'%':'—';
 let weak=rows.filter(r=>r.status==='Perlu latihan').length,known=rows.filter(r=>r.n).length;
 $('app').innerHTML=headerHtml('Progres / Analitik')+'<div class="setup-heading"><h1>Peta kemampuan<span>.</span></h1><p>Lihat perkembangan, akurasi tanpa bantuan, dan materi yang perlu dipelajari.</p></div><div class="learning-strip analytics-strip"><div><span>Soal dijawab</span><strong>'+summary.answered+'</strong></div><div><span>Akurasi semua sesi</span><strong>'+accuracy+'</strong></div><div><span>Akurasi mandiri v12</span><strong>'+solo+'</strong></div><div><span>Materi diuji</span><strong>'+known+'/'+rows.length+'</strong></div><div><span>Perlu latihan</span><strong>'+weak+'</strong></div></div><div class="personal-layout"><section class="panel pad"><h2>Aktivitas 7 hari</h2><p>Jumlah soal yang dijawab pada sesi selesai setiap hari.</p>'+chart12(p.days)+'</section><section class="panel pad"><h2>Prioritas belajar</h2>'+rows.filter(r=>r.n>0).slice(0,3).map(r=>'<div class="priority-row"><div><b>'+e(r.topic)+'</b><p>'+r.independent+'% mandiri · '+r.n+' sampel</p></div>'+focusBtn12(r,'Latih')+'</div>').join('')+(known?'':'<p>Belum ada bukti baru. Selesaikan sesi diagnostik untuk mulai memetakan topik.</p><button class="primary" onclick="diagnostic12()">Mulai diagnostik</button>')+'</section></div><section class="panel pad skill-section"><div class="heading"><div><h2>Penguasaan per topik</h2><p>Persentase mandiri dari maksimal 20 jawaban terakhir. Minimal 5 jawaban untuk status Kuat atau Perlu latihan.</p></div><select aria-label="Filter subtes" onchange="analysisFilter12=this.value;analytics12()">'+['Campuran','PPU','PBM'].map(v=>opt(v,analysisFilter12)).join('')+'</select></div><div class="skill-grid">'+rows.map(r=>'<article class="skill-card"><div class="skill-top"><span class="topic-label">'+r.s+'</span><span class="skill-status '+(r.status==='Kuat'?'strong':r.status==='Perlu latihan'?'weak':'')+'">'+r.status+'</span></div><h3>'+e(r.topic)+'</h3><strong>'+(r.n?r.independent+'%':'—')+'</strong><div class="progress-track"><i style="width:'+(r.independent||0)+'%"></i></div><p>'+r.n+' sampel terbaru'+(r.n?' · benar '+r.pct+'%':'')+'</p>'+focusBtn12(r,'Latih topik')+'</article>').join('')+'</div></section><section class="panel pad history12"><h2>Riwayat sesi</h2>'+(records.length?records.slice(0,100).map(h=>'<div class="history-row"><div><b>'+e(h.s)+'</b><div class="muted tiny">'+new Date(h.date).toLocaleDateString('id-ID')+' · '+e(h.mode)+' · '+h.correct+'/'+h.total+' benar · '+Math.round(h.seconds/60)+' mnt</div></div><b>'+Math.round(h.correct/h.total*100)+'%</b></div>').join(''):'<p>Belum ada sesi selesai.</p>')+'</section><div class="button-row"><button class="secondary" onclick="go(\'account\')">Cadangkan progres</button>'+(mistakes.length?'<button class="primary" onclick="retryMistakes()">Latih soal yang salah</button>':'')+(records.length||mistakes.length?'<button class="secondary" onclick="clearData()">Hapus riwayat dan daftar kesalahan</button>':'')+'</div><p class="footer">Riwayat lama tetap tercatat pada akurasi keseluruhan; peta kemampuan memakai data terperinci sejak v12. Persentase latihan bukan nilai resmi UTBK.</p>';
}
const dashOld12=dashboard;dashboard=function(){dashOld12();let p=plan12();const block='<section class="adaptive-callout"><div><span class="kicker">Jalur belajar personal</span><h2>'+ (p.goal?'Belajar sesuai kebutuhanmu.':'Target hari ini tercapai.')+'</h2><p>'+p.today.answered+'/'+prefs12.daily+' soal hari ini · '+p.coverage+'/'+p.rows.length+' topik teruji'+(p.due.length?' · '+p.due.length+' topik perlu tinjauan':'')+'</p><div class="button-row"><button class="primary" onclick="startAdaptive12()">Latihan adaptif</button><button class="secondary" onclick="go(\'personal\')">Rencana belajar</button></div></div><div class="adaptive-mini"><b>'+Math.min(100,Math.round(p.today.answered/prefs12.daily*100))+'%</b><span>target harian</span><div class="progress-track"><i style="width:'+Math.min(100,Math.round(p.today.answered/prefs12.daily*100))+'%"></i></div></div></section>'; $('app').innerHTML=$('app').innerHTML.replace('<section class="paths">',block+'<section class="paths">').replace('onclick="quickStart(true)"','onclick="diagnostic12()"').replace('Latih materi ini','Mulai diagnostik');};
const practiceOld12=practice;practice=function(){practiceOld12();$('app').innerHTML=$('app').innerHTML.replace('<section class="official-panel">','<section class="adaptive-callout compact"><div><h3>Latihan adaptif</h3><p>Sistem memilih soal berikutnya dari hasil dan tingkat kemampuanmu.</p></div><button class="primary" onclick="go(\'adaptive\')">Atur latihan adaptif</button></section><section class="official-panel">')};
const quizOld12=quiz;quiz=function(){quizOld12();if(page!=='quiz'||!session?.adaptive12||session.finished)return;let msg='<div class="adaptive-banner"><b>Adaptif · '+e(current().level)+'</b><span>'+e(session.decision12)+'</span></div>'; $('app').innerHTML=$('app').innerHTML.replace('<div class="study-progress">',msg+'<div class="study-progress">').replace(/<button aria-label="Soal (\d+)" onclick="jump\((\d+)\)"/g,(m,n,i)=>Number(i)>session.frontier12?'<button disabled aria-label="Soal '+n+' terkunci" onclick="jump('+i+')"':m);};
const resultOld12=result;result=function(){resultOld12();if(!session?.summary?.attempts12)return;const h=session.summary,attempts=h.attempts12,solo=attempts.filter(a=>a.ok&&!a.help).length,assisted=attempts.filter(a=>a.help).length;
 $('app').innerHTML=$('app').innerHTML.replace('<section class="review">','<section class="adaptive-callout compact"><div><h3>Bukti pembelajaran sesi ini</h3><p>'+solo+'/'+attempts.length+' benar mandiri · '+assisted+' menggunakan bantuan'+(h.adaptive12?' · '+h.planned12+' soal direncanakan':'')+'. Materi yang belum dijawab tidak dihitung dalam penguasaan.</p></div><button class="secondary" onclick="go(\'personal\')">Lihat rencana berikutnya</button></section><section class="review">');};
const navOld12=nav;nav=function(){navOld12();$('nav').innerHTML+=[['personal','Rencana'],['adaptive','Adaptif'],['account','Akun']].map(([id,l])=>'<button class="'+(page===id?'active':'')+'" onclick="go(\''+id+'\')">'+l+'</button>').join('')};
const renderOld12=render;render=function(){const special={personal:personalPage12,adaptive:adaptivePage12,analytics:analytics12,account:()=>accountPage12()};if(special[page]){nav();special[page]()}else renderOld12()};


const quickOld12=quickStart;quickStart=function(adaptive=false){if(adaptive)diagnostic12();else quickOld12(false)};
