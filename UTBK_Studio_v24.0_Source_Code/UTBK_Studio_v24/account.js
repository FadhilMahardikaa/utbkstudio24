/* Explicit cloud backup/restore, using platform authentication. Offline export keeps the app portable. */
let cloud12={loading:false,loaded:false,authenticated:false,revision:0,updated:null,error:'',busy:false,notice:''};
const cloudLimit12=900000;
// In-page confirmations work in embedded previews that suppress window.confirm().
let pendingAccount12=null;
const accountConfirmInfo12={
 push:{title:'Ganti cadangan akun?',description:'Cadangan lama di akun akan diganti dengan progres lokal saat ini.',label:'Ganti cadangan',button:'account-push12'},
 pull:{title:'Pulihkan cadangan akun?',description:'Riwayat, simpanan, kesalahan, kartu dan preferensi lokal akan diganti. Unduh cadangan JSON dahulu jika ingin menyimpan salinannya.',label:'Ya, pulihkan cadangan',button:'account-pull12'},
 delete:{title:'Hapus cadangan akun?',description:'Cadangan online akan dihapus. Progres di browser ini tidak ikut dihapus. Tindakan ini tidak dapat dibatalkan.',label:'Ya, hapus cadangan',button:'account-delete12'},
 import:{title:'Pulihkan cadangan JSON?',description:'Riwayat, simpanan, kesalahan, kartu dan preferensi lokal akan diganti dengan isi file ini.',label:'Ya, pulihkan JSON',button:'account-import12'}
};
function askAccount12(kind,run){
 if(pendingAccount12||cloud12.busy||page!=='account')return;
 pendingAccount12={kind,run};cloud12.error='';cloud12.notice='';accountPage12();
 $('account-cancel12')?.focus?.();
}
function resolveAccount12(ok){
 const pending=pendingAccount12;if(!pending)return;
 pendingAccount12=null;
 if(!ok){cloud12.notice='Tindakan dibatalkan. Data tidak diubah.';accountPage12();$(accountConfirmInfo12[pending.kind].button)?.focus?.();return;}
 return pending.run();
}
function confirmMarkup12(){
 if(!pendingAccount12)return '';
 const info=accountConfirmInfo12[pendingAccount12.kind];
 return '<div class="account-confirm-backdrop"><section class="account-confirm-box" role="alertdialog" aria-modal="true" aria-labelledby="account-confirm-title" aria-describedby="account-confirm-description"><h2 id="account-confirm-title">'+e(info.title)+'</h2><p id="account-confirm-description">'+e(info.description)+'</p><div class="account-confirm-actions"><button id="account-cancel12" type="button" class="secondary" onclick="resolveAccount12(false)">Batal</button><button id="account-confirm12" type="button" class="'+(pendingAccount12.kind==='delete'?'account-danger12':'primary')+'" onclick="resolveAccount12(true)">'+e(info.label)+'</button></div></section></div>';
}
document.addEventListener('keydown',event=>{
 if(!pendingAccount12)return;
 if(event.key==='Escape'){event.preventDefault();resolveAccount12(false);}
 if(event.key==='Tab'){event.preventDefault();const cancel=$('account-cancel12'),approve=$('account-confirm12');(document.activeElement===cancel?approve:cancel)?.focus?.();}
});

function snapshot12(){return {schema:12,history:records,bookmarks:saved,mistakes,flash:flashKnown,prefs:prefs12,paperOpened24:read('paper-open-v24',[])}}
function applySnapshot12(data){
 if(!validateSnapshot12(data))throw Error('Format cadangan tidak cocok atau rusak.');
 // Serialize all before applying. Roll back local storage if any write fails.
 const entries={'history':data.history,'bookmarks':data.bookmarks,'mistakes':data.mistakes,'flash-known':data.flash,'plan-v12':data.prefs,'paper-open-v24':[...new Set([...read('paper-open-v24',[]),...(data.paperOpened24||[])])]},old={};
 try{for(const k of Object.keys(entries)){old[k]=localStorage.getItem('utbkstudio-'+k)}
  for(const k of Object.keys(entries)){localStorage.setItem('utbkstudio-'+k,JSON.stringify(entries[k]))}
 }catch(err){for(const k of Object.keys(old)){try{if(old[k]===null||old[k]===undefined)localStorage.removeItem('utbkstudio-'+k);else localStorage.setItem('utbkstudio-'+k,old[k])}catch{}}throw Error('Penyimpanan browser tidak mencukupi atau tidak tersedia.')}
 records=data.history;saved=data.bookmarks;mistakes=data.mistakes;flashKnown=data.flash;prefs12=data.prefs;session=null;selection=null;
}
function exportBackup12(){
 const data=JSON.stringify(snapshot12());if(!validateSnapshot12(JSON.parse(data))){toast('Data lokal tidak sesuai format cadangan.');return}
 const url=URL.createObjectURL(new Blob([data],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='UTBK_Studio_Cadangan_v12_'+dayKey12()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Cadangan JSON dibuat.')
}
async function importBackup12(input){
 const f=input.files?.[0];if(!f||pendingAccount12||cloud12.busy)return;
 try{if(f.size>cloudLimit12*5)throw Error('Cadangan terlalu besar.');const data=JSON.parse(await f.text());if(!validateSnapshot12(data))throw Error('Format cadangan tidak sesuai.');
 askAccount12('import',()=>{try{applySnapshot12(data);cloud12.notice='Cadangan JSON dipulihkan pada browser ini.';}catch(err){cloud12.error=err.message||'Gagal memulihkan file cadangan.';}accountPage12();});
 }catch(err){toast(err.message||'Gagal membuka file cadangan.')}finally{input.value=''}
}
async function api12(method='GET',body){
 if(typeof location!=='undefined'&&location.protocol==='file:')throw Error('Mode offline: gunakan cadangan JSON atau buka website untuk cadangan akun.');
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
 try{
 const response=await fetch('/api/progress',{method,headers:{'Content-Type':'application/json'},credentials:'same-origin',cache:'no-store',signal:controller.signal,...(body!==undefined?{body:JSON.stringify(body)}:{})});
 let data;try{data=await response.json()}catch{throw Error('Respons layanan cadangan tidak valid. Perbarui status dan coba kembali.')}
 if(!response.ok){if(response.status===409){cloud12.loaded=false;cloud12.authenticated=false;throw Error('Cadangan berubah di perangkat lain. Perbarui status sebelum mencoba lagi.')}throw Error(data.error||'Layanan cadangan tidak tersedia.')}
 return data;
 }catch(err){
 if(controller.signal.aborted||err instanceof TypeError){cloud12.loaded=false;cloud12.authenticated=false;throw Error('Koneksi terputus atau terlalu lama. Perbarui status untuk memastikan hasil tindakan sebelum mencoba lagi.');}
 throw err;
 }finally{clearTimeout(timer)}
}
async function refreshCloud12(){
 if(cloud12.loading||cloud12.busy||pendingAccount12)return;cloud12.loading=true;cloud12.error='';cloud12.notice='';if(page==='account')accountPage12();
 try{const data=await api12();cloud12={...cloud12,...data,loaded:true,notice:cloud12.notice};delete cloud12.snapshot}
 catch(err){cloud12.loaded=true;cloud12.authenticated=false;cloud12.error=err.message||'Koneksi gagal.'}
 finally{cloud12.loading=false;if(page==='account')accountPage12()}
}
async function accountOperation12(message,run){
 if(cloud12.busy||cloud12.loading)return;
 cloud12.busy=true;cloud12.error='';cloud12.notice=message;accountPage12();
 try{await run()}catch(err){cloud12.notice='';cloud12.error=err.message||'Tindakan gagal. Perbarui status untuk mencoba lagi.'}
 finally{cloud12.busy=false;if(page==='account')accountPage12()}
}
function pushCloud12(){
 if(!cloud12.authenticated||cloud12.busy||cloud12.loading||pendingAccount12)return;
 const snapshot=snapshot12();if(!validateSnapshot12(snapshot)){toast('Data lokal tidak sesuai format cadangan.');return}if(new TextEncoder().encode(JSON.stringify(snapshot)).length>cloudLimit12){toast('Cadangan terlalu besar untuk cloud. Gunakan ekspor JSON.');return}
 const revision=cloud12.revision;
 const run=()=>accountOperation12('Menyimpan cadangan…',async()=>{const data=await api12('PUT',{revision,snapshot});cloud12.revision=data.revision;cloud12.updated=data.updated;cloud12.notice='Cadangan terbaru berhasil disimpan ke akun.'});
 if(revision>0)askAccount12('push',run);else return run();
}
function pullCloud12(){
 if(!cloud12.authenticated||cloud12.busy||cloud12.loading||pendingAccount12||!cloud12.revision)return;
 const revision=cloud12.revision;
 askAccount12('pull',()=>accountOperation12('Memulihkan cadangan…',async()=>{
 const data=await api12();if(data.revision!==revision){cloud12.loaded=false;cloud12.authenticated=false;throw Error('Cadangan berubah. Perbarui status sebelum memulihkan.');}if(!data.snapshot)throw Error('Cadangan tidak ditemukan.');
 applySnapshot12(data.snapshot);cloud12.revision=data.revision;cloud12.updated=data.updated;cloud12.notice='Progres akun dipulihkan pada browser ini.';
 }));
}
function deleteCloud12(){
 if(!cloud12.authenticated||cloud12.busy||cloud12.loading||pendingAccount12||!cloud12.revision)return;
 const revision=cloud12.revision;
 askAccount12('delete',()=>accountOperation12('Menghapus cadangan…',async()=>{await api12('DELETE',{revision});cloud12.revision=0;cloud12.updated=null;cloud12.notice='Cadangan akun dihapus. Progres lokal tetap tersedia.'}));
}
function accountPage12(){
 const c=cloud12,disabled=c.loading||c.busy||pendingAccount12?' disabled':'';
 $('app').innerHTML=headerHtml('Akun / Cadangan')+'<div class="setup-heading"><h1>Akun &amp; progres<span>.</span></h1><p>Kelola progres di perangkat ini, pindahkan cadangan ke perangkat lain, atau gunakan versi offline.</p></div><div class="personal-layout"'+(pendingAccount12?' inert':'')+'><section class="panel pad"><h2>Cadangan akun</h2><p>Website privat memakai identitas masuk ChatGPT. Tidak perlu membuat kata sandi baru. Data hanya disimpan ke akun setelah kamu menekan tombol Cadangkan.</p><div class="account-status"><b>'+(c.loading?'Memeriksa akun…':c.authenticated?'Terhubung dengan akun ChatGPT':c.loaded?'Cadangan online belum tersedia':'Status belum diperiksa')+'</b><p>'+(c.authenticated?(c.updated?'Cadangan terakhir: '+e(new Date(c.updated).toLocaleString('id-ID')):'Belum ada cadangan akun.'):c.error?e(c.error):'Periksa status akun saat terhubung ke website.')+'</p></div><div class="account-actions"><button class="secondary" onclick="refreshCloud12()"'+disabled+'>Perbarui status</button>'+(c.authenticated?'<button class="primary" id="account-push12" onclick="pushCloud12()"'+disabled+'>Cadangkan progres</button><button class="secondary" id="account-pull12" onclick="pullCloud12()"'+(c.revision?disabled:' disabled')+'>Pulihkan cadangan</button><button class="secondary" id="account-delete12" onclick="deleteCloud12()"'+(c.revision?disabled:' disabled')+'>Hapus cadangan</button>':'')+'</div>'+((c.error||c.notice)?'<div class="account-notice" role="status">'+e(c.error||c.notice)+'</div>':'')+'<p class="footer">Cadangan memuat riwayat, simpanan soal, kesalahan, kartu yang dipahami, dan preferensi. Laporan audit tetap lokal. Tidak ada sinkronisasi otomatis yang berisiko mengganti data lain.</p></section><section class="panel pad"><h2>Cadangan perangkat</h2><div class="account-status"><b>'+records.length+' sesi lokal · '+saved.length+' soal tersimpan</b><p>'+mistakes.length+' soal untuk diulang · '+flashKnown.length+' kartu dipahami</p></div><div class="account-actions"><button class="primary" onclick="exportBackup12()">Unduh cadangan JSON</button><button class="secondary" id="account-import12" onclick="document.getElementById(\'file-backup12\').click()">Pulihkan JSON</button><input id="file-backup12" type="file" accept=".json,application/json" hidden onchange="importBackup12(this)"></div><p class="footer">Cadangan JSON tidak berisi kata sandi. Simpan file di tempat pribadi. Cadangan versi mandiri juga bisa dipindahkan melalui JSON.</p></section></div>'+confirmMarkup12();
}
const goBefore12=go;go=function(p){if(p!=='account')pendingAccount12=null;goBefore12(p);if(p==='account'&&!cloud12.loaded&&!cloud12.loading)refreshCloud12()};
render();
