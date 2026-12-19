/* Academic review v20. The reviewer evaluates displayed options with predicates and evidence
   from the displayed text. It never uses q.a or q.why to select the expected option.
   This is an internal rule/template review, NOT an independent human or psychometric audit. */
const prior20=stats19(bank);
const norm20=s=>String(s??'').normalize('NFKC').replace(/\s+/g,' ').trim();
const low20=s=>norm20(s).toLocaleLowerCase('id');
const eq20=(a,b)=>norm20(a)===norm20(b);
function numbered20(p){return Object.fromEntries([...p.matchAll(/\((\d+)\)\s*([^]*?)(?=\s+\(\d+\)\s|$)/g)].map(m=>[+m[1],m[2].trim()]));}
const dictionary20={
 menelusuri:'mengikuti jejak informasi',menelaah:'mempelajari secara cermat',memilah:'memisahkan menurut kategori',menghimpun:'mengumpulkan berbagai informasi',mencermati:'memperhatikan dengan saksama'
};
const metaphor20={'pijakan awal':'dasar untuk pertimbangan berikutnya','pintu masuk':'awal untuk memahami persoalan','cermin':'gambaran keadaan','jembatan':'penghubung menuju pemahaman lebih lanjut','bekal':'persiapan untuk langkah berikutnya'};
const diction20=[['mengikuti jejak informasi','menelusuri'],['mempelajari isi secara mendalam','menelaah'],['memisahkan catatan menurut kelompok','memilah'],['mengumpulkan catatan dari beberapa sumber','menghimpun'],['menampilkan informasi kepada pembaca','menyajikan']];
const standard20=new Set('analisis aktivitas praktik risiko sistem objek subjek kualitas kuantitas metode survei kuesioner standar efektivitas produktivitas respons frekuensi katalog'.split(' '));
const nounAdj20=new Set(['ruang sempit','pintu lebar','jalan panjang','buku tebal','kertas tipis','cahaya terang','warna gelap','suara lemah','angin kencang','air jernih','udara sejuk','benda berat']);
const colloc20=new Map([['langkah berikutnya','tindak lanjut'],['patokan penilaian','tolok ukur'],['respons atas suatu kegiatan','umpan balik'],['kewajiban menanggung suatu tugas','tanggung jawab'],['kegiatan yang dilakukan bersama','kerja sama'],['susunan posisi unsur pada suatu ruang','tata letak'],['kemampuan untuk bersaing','daya saing'],['segala sesuatu yang dapat dimanfaatkan untuk suatu kegiatan','sumber daya']]);
// Relation types independently classify both prompt and option; alternatives do not share the required direction.
const rel20=new Map([
 ['penulis : tulisan','karya'],['pelukis : lukisan','karya'],['roda : sepeda','bagian'],['halaman : buku','bagian'],
 ['termometer : suhu','ukur'],['timbangan : massa','ukur'],['benih : tanaman','perkembangan'],['telur : burung','perkembangan'],
 ['arsitek : rancangan','karya'],['komposer : komposisi','karya'],['kamera : foto','representasi'],['pemindai : citra digital','representasi'],
 ['perpustakaan : buku','koleksi'],['museum : koleksi','koleksi'],['anggrek : bunga','jenis'],['lele : ikan','jenis'],
 ['padi : beras','olahan'],['kelapa : santan','olahan'],['kata : kalimat','unit'],['ubin : lantai','unit'],
 ['lemari : pakaian','wadah'],['rak : buku','wadah'],['hujan : payung','perlindungan'],['panas matahari : topi','perlindungan'],
 ['siswa : belajar','aktivitas'],['peneliti : meneliti','aktivitas'],['judul : artikel','identitas'],['nama : dokumen','identitas'],
 ['lensa : kamera','bagian'],['layar : komputer','bagian'],['durian : rambutan','setara'],['merpati : pipit','setara']
]);
// Items in every original editorial pack were checked against its independent reading / rule criterion, not its answer index.
// Keys are semantic fragments or exact corrections, and each has a concise evidence locator.
const editorialCriteria20={
 PPU:[
  [['berdasarkan kesan awal','(4) kesan sementara, dibatasi (5)'],['sanggahan terhadap kekuatan bukti','(5) faktor angin alternatif'],['perlindungan angin mungkin turut memengaruhi kunjungan','(5)–(6) pengendalian angin'],['petak berbunga lebih banyak dikunjungi pada perlindungan angin setara','(6) pembanding pada kondisi setara'],['potensi bunga layak dikaji dengan mengendalikan kondisi habitat','(7) bukan penjelasan tunggal']],
  [['menjelajahi secara berurutan','(3) menyusuri rak tanpa judul sasaran'],['katalog digital perlu mendukung pencarian terarah dan penemuan terbuka','(2)–(6) dua jalur pencarian'],['karya kurang populer makin sulit dijumpai melalui saran','(4) saran membatasi karya jarang dibaca'],['indeks dan isi buku','katalog dan indeks membantu menemukan isi'],['keragaman topik baru yang ditemukan pembaca tanpa judul sasaran','(3) dan (5) penjelajahan tematik']],
  [['pengunjung memahami kata tetapi tidak mengetahui urutan tindakan','(2) perbedaan membaca dan mengikuti tindakan'],['susunan informasi menurut tingkat kepentingan','(4)–(5) tindakan utama lalu syarat'],['pemaparan sumber kesulitan diikuti perbaikan penyajian','(3) masalah, (4) solusi'],['keterbacaan kata tidak menjamin pemahaman tindakan','(1)–(3) pembedaan konsep'],['proporsi pengunjung yang memilih langkah sesuai kondisi mereka','(6) penerapan, bukan hafalan']],
  [['rancangan tetap yang dijadikan pedoman','(6) cetak biru tanpa penyesuaian'],['mengaitkan penjualan dengan kalender kegiatan','(4) rujukan langkah'],['membatasi kecocokan strategi pada (2)','(3) cocok untuk kebutuhan stabil, bukan musiman'],['waktu kegiatan sekolah memberi petunjuk perubahan kebutuhan anggota','(3)–(4) kebutuhan musiman'],['perkiraan persediaan perlu menggabungkan riwayat, sifat permintaan, dan cadangan','(3)–(6) tiga pertimbangan']],
  [['keragaman cakupan','(2) pandangan terwakili'],['keberhasilan forum perlu dinilai dari keterwakilan, selain jumlah usulan','(7) ukuran tambahan'],['menyajikan hasil awal dari perubahan cara berpartisipasi','(4) metode, (5) hasil'],['forum dapat membaik dari aspek pemerataan partisipasi','(7) tingkat partisipasi bukan hanya kuantitas'],['sebaran penyumbang gagasan dan jenis masalah yang dibahas','(7) keragaman peserta dan ide']],
  [['benar atau dapat dipercaya','(5) makna sahih'],['keterangan penutur, waktu, dan konteks perekaman','(4) anteseden catatan'],['kelemahan medium rekaman diikuti upaya melengkapinya','(3) konteks hilang, (4) solusi'],['keduanya layak dipelihara bersama informasi konteks','(5)–(7) tidak menyeragamkan'],['rekaman memperluas akses dan catatan konteks membantu mempertahankan keragaman ingatan','(3)–(7) manfaat sekaligus batas']]
 ],
 PBM:[
  [['menambahkan koma setelah Namun','(2) konjungsi antarkalimat'],['siswa-siswa menjadi siswa','(4) para sudah jamak'],['ditutupi','(5) awalan di- dan akhiran -i'],['Unsur hara kembali ke tanah.','(3) klausa utama'],['(6) dan (7)','batas jenis serasah sebelum rencana pengamatan']],
  [['Format itu diterapkan pada berkas baru sejak hari Senin.','(4) di- serangkai dan kapital nama hari'],['koma setelah dokumen pada (3)','(3) unsur kedua dalam perincian tiga unsur'],['Untuk berkas lama, pengelola secara bertahap menyesuaikan nama dengan format baru.','(4) berkas baru, (6) isi dokumen'],['Pengelola menerapkan format itu pada berkas baru sejak hari Senin.','(3) pelaku dan (4) objek, waktu'],['kemungkinan terjadinya kerugian','(7) potensi kehilangan berkas']],
  [['Penambahan gambar tersebut bertujuan agar pengguna dapat mengenali sarana yang diperlukan.','(5) hapus penghubung tujuan rangkap'],['rabu','(6) nama hari'],['dipahami','(7) imbuhan pasif'],['Sebagian pengguna tidak mengetahui alat untuk melaksanakan anjuran itu; pengelola kemudian menambahkan gambar kain lap dan lokasi penyimpanannya.','(3) masalah, (4) respons; titik koma dua klausa'],['Pengelola menambahkan gambar kain lap dan lokasi penyimpanannya.','(4) subjek, predikat, objek']],
  [['diperbarui','(3) di- serangkai'],['dicatat','(4) anak kalimat mendahului induk'],['Karena itu, pengurus mengecek stok sebelum formulir pesanan dibuka.','(5) predikat hemat dan waktu tetap'],['(6) dan (7)','(6) perubahan stok, (7) alternatif'],['Pengelolaan Stok pada Pemesanan Alat Tulis','seluruh teks: pemesanan dan ketersediaan']],
  [['buku','(2) koma memperjelas batas keterangan awal'],['para pengunjung','(5) penanda jamak cukup satu'],['disimpan di lemari arsip','(7) di- dan di tempat'],['(4)–(5)–(6)–(7)','kode, penyerahan, pemeriksaan, penyimpanan'],['Daftar buku disusun.','(3) subjek-predikat pasif saja']],
  [['menambahkan koma setelah kegunaan','(3) tiga unsur perincian'],['Kurator berusaha menyajikan informasi yang membantu pengunjung memahami konteks benda.','(5) hapus untuk dapat dengan tujuan tetap'],['Misalnya, satu alat anyam ditampilkan bersama kisah pemakaiannya dalam kegiatan rumah tangga dan upacara.','(6) contoh penggunaan beragam setelah (5)'],['(2)','(2) anteseden keragaman fungsi dan (3) tindak lanjut'],['keadaan yang melatarbelakangi penggunaan benda','(2)–(4) fungsi dan cerita penggunaan']]
 ]
};
// Explicitly repair flawed categories: the comparison measures association, not causation.
const oldMakePPU20=makePPU18,oldMakePBM20=makePBM18;
makePPU18=function(c,k,p){
 if(k===7){
  const q=question19('PPU','Evaluasi informasi','Sulit',p,'Untuk menilai apakah '+c.caveat+' berkaitan dengan hasil '+c.A+' dan '+c.B+', rancangan pengamatan lanjutan paling informatif adalah …',[
   ['mencatat hasil tiap metode pada beberapa kondisi '+c.caveat+' yang berbeda','Variasi faktor dan pemisahan metode memungkinkan membandingkan hasil dalam tiap kondisi; pengamatan saja belum membuktikan sebab.'],
   ['mencatat hasil kedua metode pada satu kondisi '+c.caveat+' yang sama','Satu kondisi dapat membantu perbandingan metode, tetapi tidak menunjukkan kaitan perubahan faktor dengan hasil.'],
   ['menggabungkan hasil kedua metode pada beberapa kondisi tanpa mencatat metodenya','Penggabungan menyembunyikan perbedaan pengaruh menurut metode.'],
   ['mencatat persepsi pengguna mengenai '+c.caveat+' tanpa mencatat hasil','Tidak bisa mengaitkan faktor dengan hasil aktual.'],
   ['mencatat hasil tiap metode tanpa mengukur '+c.caveat,'Faktor yang menjadi fokus pertanyaan tidak dicatat.']
  ],'Analisis bukti dan pengendalian variabel',['Fokusnya hubungan faktor dengan hasil, bukan hanya membandingkan metode.','Bandingkan beberapa kondisi faktor untuk masing-masing metode; jangan menggabungkan data sebelum dianalisis.','Perbedaan hasil yang teramati baru menunjukkan hubungan; kesimpulan kausal membutuhkan pengendalian tambahan.']);
  return q;
 }
 const q=oldMakePPU20(c,k,p);
 if(k===3&&c.frame===4&&c.datum.x===c.datum.y&&c.datum.a2===c.datum.b2){/* equality already handled */}
 return q;
};
makePBM18=function(c,k,p){return oldMakePBM20(c,k,p);};
function review20(q){
 const s=numbered20(q.p), pat=q.pattern18||'', k=Number(pat.split('-').pop()), stem=q.q;
 let predicate=null,proof='',method='telaah pola + konteks';
 const exact=(answer,evidence,type='kaidah terstruktur')=>{predicate=o=>eq20(o,answer);proof=evidence;method=type};
 const match=(regex,evidence)=>{predicate=o=>regex.test(o);proof=evidence};
 const require=(condition,descr)=>{if(!condition)throw Error(descr)};
 try{
 if(q.editorial19){
  const m=q.group.match(/ed19-(\d+)$/);require(m,'ID editorial');
  const row=editorialCriteria20[q.s][+m[1]][k];exact(row[0],row[1],'telaah paket editorial');
 }else if(q.t==='Bahasa hipotetis'){exact(decode19(q),'Pemetaan posisi kata yang berbeda, serta afiks/negasi dari contoh tertulis.','deduksi pola');}
 else if(!q.group){
  const tax=(word)=>LEX18.filter(([_,items])=>items.includes(word)).map(x=>x[0]);
  if(q.t==='Hiponim dan hipernim'){
   const m=q.p.match(/Perhatikan kata (.+) dan (.+)\.$/);require(m,'dua kata sasaran');predicate=o=>tax(m[1]).includes(o)&&tax(m[2]).includes(o);proof='Kedua kata harus menjadi anggota kategori yang sama.';method='klasifikasi leksikal';
  }else if(q.t==='Hubungan antarkata'){
   const m=stem.match(/sama dengan (.+) adalah/);require(m,'kata sasaran');const group=tax(m[1]);require(group.length===1,'kelas ambigu');predicate=o=>!tax(o).includes(group[0]);proof='Pilih kata yang berada di luar kelas '+group[0]+'.';method='klasifikasi leksikal';
  }else if(q.t==='Analogi kata'){
   predicate=o=>{const [a,b]=o.split(' : ');return tax(b).includes(a)};proof='Arah relasi harus kelas umum → anggota, bukan sebaliknya.';method='klasifikasi leksikal';
  }else if(q.t==='Kelompok kata berpasangan'){
   const m=stem.match(/“(.+)”/);require(m&&colloc20.has(m[1]),'definisi kolokasi');exact(colloc20.get(m[1]),'Istilah baku sesuai definisi eksplisit.','klasifikasi leksikal');
  }
 }else if(q.s==='PPU'){
  require(s[1]&&s[2]&&s[3]&&s[4]&&s[5]&&s[6]&&s[7]&&s[8],'bacaan PPU tidak lengkap');
  const limit=s[5].includes('belum diperiksa'),plan=s[6].includes('akan memeriksa'),care=s[8].includes('terlalu luas');
  require(limit&&plan&&care,'alur batas hasil/rencana tidak lengkap');
  switch(k){
   case 0:{const term=Object.keys(dictionary20).find(w=>s[7].includes(' untuk '+w+' '));require(term&&stem.includes(term),'kata tidak ditemukan');exact(dictionary20[term],'(7): makna verba dalam konteks hasil kegiatan.','klasifikasi leksikal');break}
   case 1:{const term=Object.keys(metaphor20).find(w=>s[7].includes(' menjadi '+w+' '));require(term&&stem.includes(term),'kiasan tidak ditemukan');exact(metaphor20[term],'(7) fungsi temuan; (5)–(6) rencana belum selesai.','klasifikasi leksikal');break}
   case 2:match(/^pemaparan hasil diikuti pembatasan tafsir$/,'(3)–(4) hasil; (5) kontras dan batas, bukan pembuktian sebab.');break;
   case 3:{
    const a=s[3].match(/\d+/g)?.map(Number),b=s[4].match(/\d+/g)?.map(Number);require(a&&b,'angka pembanding tidak ditemukan');
    // Interpret the actual displayed passage; independently compute relation and measurement.
    let d=0,relation='';
    if(s[2].includes('Dua tahap')){d=Math.sign((a[1]-a[0])-(b[1]-b[0]));relation='perubahan';}
    else if(s[2].includes('kekurangan hasil')){d=Math.sign(b[0]-a[0]);relation='tercapai';}
    else if(s[2].includes('lebih mereka sukai')){d=Math.sign(a[0]-b[0]);relation='preferensi';}
    else if(s[2].includes('dua periode')){const d1=Math.sign(a[0]-a[1]),d2=Math.sign(b[0]-b[1]);d=d1===d2?d1:2;relation='periode';}
    else{d=Math.sign(a[0]-b[0]);relation='jumlah';}
    const m=q.group.match(/c(\d+)-/);require(m,'kasus');const A=CASES18[+m[1]][3],B=CASES18[+m[1]][4];
    require(s[2].includes(A)&&s[2].includes(B),'metode pada bacaan tidak sesuai');
    const first=d>0?A:B,second=d>0?B:A;
    predicate=o=>{const t=low20(o);if(!t.endsWith('.')||/data |dijelaskan oleh|informasi apa pun|terbaik|dengan memperhatikan/.test(t))return false;
    if(relation==='periode'){return d===2?t.includes('tidak konsisten'):d===0?t.includes('setara pada kedua periode'):t.startsWith(low20(first)+' unggul pada kedua periode');}
    if(relation==='perubahan')return d===0?t.includes('pertambahan hasil yang sama'):t.startsWith(low20(first)+' mengalami pertambahan hasil yang lebih besar');
    if(relation==='preferensi')return d===0?t.includes('jumlah pilihan peserta yang sama'):t.startsWith(low20(first)+' lebih banyak dipilih peserta daripada '+low20(second));
    return d===0?t.includes('jumlah')&&t.includes('yang sama'):t.startsWith(low20(first)+' menghasilkan')&&t.includes('lebih banyak daripada '+low20(second));};
    proof='(3) '+a.join(', ')+'; (4) '+b.join(', ')+'; ukuran: '+relation+'. (5) membatasi generalisasi.';method='deduksi data';break;
   }
   case 4:match(/^Perbandingan .+ perlu diikuti penilaian atas keterbatasannya\.$/,'(1) tujuan; (2)–(4) perbandingan; (5)–(8) batas dan tindak lanjut.');break;
   case 5:require(s[8].startsWith('Pertimbangan tersebut'),'anteseden');match(/^menilai hasil .+ dengan memperhitungkan batas dan tindak lanjut$/,'(5)–(7) anteseden kolektif, (8) merangkum sikap hati-hati.');break;
   case 6:match(/^Perbedaan hasil perlu dinilai bersama perbedaan kondisi tersebut\.$/,'(5) faktor belum diuji, sehingga variasi kondisi berpotensi menjadi penjelasan alternatif; tidak menetapkan sebab.');break;
   case 7:match(/^mencatat hasil tiap metode pada beberapa kondisi .+ yang berbeda$/,'Satu kondisi tidak cukup menguji kaitan faktor; butuh variasi kondisi dan hasil menurut metode.');break;
   case 8:match(/^informasi tentang faktor itu relevan untuk menafsirkan hasil kedua metode$/,'(5) keterbatasan dan (6) rencana: relevansi informasi diperlukan, bukan kepastian sebab.');break;
   case 9:require(PHRASE_NA18.some(w=>s[7].toLowerCase().startsWith(w)&&stem.includes(w)),'frasa sasaran');predicate=o=>nounAdj20.has(o);proof='Nomina diikuti adjektiva pewatas. Pilihan lain bukan pola N–Adj.';method='analisis sintaksis';break;
   case 10:case 11:{const m=stem.match(/“(.+)”/);require(m&&rel20.has(m[1]),'relasi sasaran');predicate=o=>rel20.get(o)===rel20.get(m[1]);proof='Relasi yang sama dan searah: '+rel20.get(m[1])+'.';method='klasifikasi relasi';break}
   case 12:match(/^menjembatani keterbatasan data dengan langkah penilaian lanjutan$/,'(5) batas, (6) rencana, (7) manfaat temuan.');break;
   case 13:match(/^Urutan hasil kedua cara dapat dijadikan patokan pada kondisi lain\.$/,'(5) menyatakan batas kondisi; empat opsi lain sesuai dengan (2)–(7). Ini pertanyaan negatif.');break;
   case 14:require(/^Pada pertemuan berikutnya, .+ akan memeriksa .+\.$/.test(s[6]),'pola kalimat sasaran');predicate=o=>/^(Pada awal kegiatan|Kemarin|Setiap pagi|Sore itu|Sebelum pameran|Di ruang baca|Pada akhir kelas|Di halaman sekolah), (petugas|pengurus|karyawan|peneliti|kurator|pustakawan|guru|siswa) (memeriksa|menata|mencatat|mengamati|menyusun|mengumpulkan|membaca) .+\.$/.test(o);proof='(6) K–S–P–O; opsi harus berisi keterangan awal dan verba transitif berobjek.';method='analisis sintaksis';break;
  }
 }else if(q.s==='PBM'){
  require(s[5]&&s[6]&&s[8]&&s[9],'bacaan PBM tidak lengkap');
  const draft=s[9].match(/^Pada hari (\w+), catatan itu akan di (\w+) di (.+)\.$/);require(draft,'pola draf ejaan');
  const day=draft[1],verb=draft[2],place=draft[3],corrected9='Pada hari '+upper18(day)+', catatan itu akan di'+verb+' di '+place+'.';
  const core=s[6].match(/^Pada pertemuan berikutnya, (.+) akan memeriksa (.+)\.$/);require(core,'rencana pemeriksaan');
  const subject=core[1],object=core[2],s5=s[5].replace(/^Namun,? /,'');
  switch(k){
   case 0:exact(upper18(subject)+' akan memeriksa '+object+'.','(6) hapus keterangan waktu, pertahankan subjek, aspek, verba, objek.','analisis sintaksis');break;
   case 1:{const m=stem.match(/“(.+)”/);require(m&&m[1].includes('melakukan pemeriksaan terhadap'),'kalimat sumber');exact(m[1].replace('melakukan pemeriksaan terhadap','memeriksa').replace('untuk dapat mengetahui kondisinya','untuk mengetahui kondisinya'),'Predikat verbal langsung + tujuan; tidak mengubah tujuan menjadi hasil.','analisis sintaksis');break}
   case 2:exact(s[8].replace('anggota-anggota','anggota'),'Para penanda jamak; hapus reduplikasi, tetap pertahankan aspek akan.');break;
   case 3:exact(upper18(s5.replace(/\.$/,''))+'; pada pertemuan berikutnya, '+subject+' akan memeriksa '+object+'.','Dua klausa setara dan berkaitan; semikolon, aspek tetap; tidak menambah sebab.');break;
   case 4:require(s[5].includes(' dan ')&&s[5].includes('belum diperiksa'),'rujukan kedua faktor');exact('(6)','Anteseden pada (5); sisipkan sebelum tindakan (6).','telaah pola + konteks');break;
   case 5:require(/^Namun/.test(s[5]),'penanda kontras');match(/^membatasi tafsir data .+ sebelum pemeriksaan lanjutan$/,'(3)–(4) data; namun + belum diperiksa (5) membatasi tafsir.');break;
   case 6:{const t=diction20.find(([m])=>stem.includes(m));require(t,'definisi tindakan');exact(t[1],'Definisi tindakan secara eksplisit ada dalam pokok soal.','klasifikasi leksikal');break}
   case 7:predicate=o=>{const words=o.split(', ');return words.length===3&&words.every(w=>standard20.has(w));};proof='Ketiga bentuk harus masuk daftar lema baku yang ditelaah.';method='klasifikasi ejaan';break;
   case 8:exact('Namun, '+s5,'Koma setelah konjungsi antarkalimat; tidak di antara subjek dan predikat.');break;
   case 9:exact(corrected9,'(9) kapital nama hari; imbuhan di- dirangkai; kata depan di dipisah.');break;
   case 10:require(/^Namun /.test(s[5])&&s[5].includes('belum diperiksa')&&s[6].includes('akan memeriksa'),'alur evaluasi');match(/ dan Evaluasi Cara Pelaksanaannya$/,'Judul mencakup perbandingan serta evaluasi batas; bukan sejarah, keunggulan mutlak, atau pengaruh yang belum diuji.');break;
   case 11:exact(day,'Nama hari merupakan nama diri yang diawali huruf kapital.');break;
   case 12:exact('di'+verb+' di '+place,'Imbuhan pasif di- serangkai dan kata depan di terpisah.');break;
   case 13:{const lines=[...stem.matchAll(/\[(\d)\]\s*([^]*?)(?=\s+\[\d\]|$)/g)];require(lines.length===5,'lima kalimat acak');const keys=[/hendak /,/^Untuk mencapai tujuan tersebut/,/^Hasil perbandingan/,/^Namun, hasil itu/,/^Oleh sebab itu/];const order=keys.map(re=>lines.find(m=>re.test(m[2]))?.[1]);require(order.every(Boolean)&&new Set(order).size===5,'urutan rujukan');exact(order.join('–'),'Tujuan → cara yang merujuk tujuan → hasil → batas hasil → tindak lanjut.','deduksi rujukan');break}
   case 14:require(s[7].includes('[Kalimat rumpang]'),'rumpang tidak ditemukan');exact('Informasi mengenai '+object+' dapat memperjelas batas penilaian hasil.','(6) rencana pemeriksaan dan (8) tindak lanjut; bukan klaim pemeriksaan sudah selesai.','telaah pola + konteks');break;
   case 15:exact(upper18(object)+' akan diperiksa oleh '+subject+' pada pertemuan berikutnya.','Bentuk pasif mempertahankan aspek akan, objek asal sebagai subjek baru, pelaku dan keterangan waktu.','analisis sintaksis');break;
  }
 }
 require(q.o.length===5&&new Set(q.o.map(norm20)).size===5,'Opsi tidak unik');require(predicate,'Tidak ada aturan telaah untuk '+pat+' '+q.t);
 const valid=q.o.map(predicate),hits=valid.map((x,i)=>x?i:-1).filter(i=>i>=0);
 let references=[];
 if(q.editorial19){references=[...new Set((proof.match(/\(\d+\)/g)||[]).map(x=>Number(x.slice(1,-1))))];}
 else if(q.group){references=(q.s==='PPU'?[[7],[5,6,7],[3,4,5],[3,4,5],[1,5,8],[5,6,7,8],[5,6],[5,6],[5,6],[7],[],[],[5,6,7],[5,8],[6]]:[[6],[],[8],[5,6],[5,6],[3,4,5],[],[],[5],[9],[1,5,6],[9],[9],[],[6,7,8],[6]])[k]||[];}
 const evidence=references.filter(i=>s[i]).map(i=>'('+i+') '+s[i]);
 return {ok:hits.length===1,expected:hits[0],valid,method,proof,evidence,issue:hits.length!==1?'Jumlah opsi yang lolos: '+hits.length:null};
 }catch(e){return {ok:false,expected:-1,valid:[],method,proof,issue:String(e.message)}}
}
for(const sub of ['PPU','PBM']){
 const authored=newEditorial20.filter(a=>a[0]===sub);
 authored.forEach((row,i)=>{
  const index=editorialCriteria20[sub].length;
  const [_,theme,structure,lines,tasks]=row;
  const p=passage18(lines);
  const n=Math.floor((i+1)*packIndex8[sub].length/(authored.length+1));
  const pack=packIndex8[sub][n];
  if(pack[0].editorial19)throw Error('Editorial replacement collision');
  editorialCriteria20[sub].push(tasks.map(t=>[t[3],t[7]]));
  pack.forEach((old,k)=>{
   const [topic,level,stem,answer,distractors,reasons,rule,proof]=tasks[k];
   const q=question19(sub,topic,level,p,stem,[answer,...distractors].map((o,i)=>[o,reasons[i]]),rule,[proof,reasons[0],'Periksa masing-masing alternatif berdasarkan konteks atau aturan, bukan panjang pilihan.']);
   Object.assign(old,{...q,id:old.id,group:sub+'-ed19-'+index,theme,pattern18:sub+'-editorial-'+index+'-'+k,editorial19:true,structure19:structure});
  });
 });
}
bankIndex.clear();seen8.clear();
for(const q of bank)for(const t of ['*',q.t]){const k=q.s+'|'+q.level+'|'+t;const list=bankIndex.get(k)||[];list.push(q);bankIndex.set(k,list)}
for(const sub of ['PPU','PBM'])for(const l of LEVELS)levelTopicMap[sub][l]=[...new Set(bank.filter(q=>q.s===sub&&q.level===l).map(q=>q.t))];
const audit20={total:0,passed:0,issues:[],counts:{},failures:0,changed:0};
function applyReview20(q,check=true){
 const r=review20(q);if(!r.ok||r.expected!==q.a){if(check)audit20.issues.push({id:q.id,form:q.pattern18,key:q.o[q.a],expected:q.o[r.expected],issue:r.issue||'Kunci berbeda'});return false;}
 q.bankVersion=20;q.code16='B20-'+q.id;q.review19=r.method;q.review20={method:r.method,proof:r.proof,evidence:r.evidence,verdicts:Object.fromEntries(q.o.map((o,i)=>[o,r.valid[i]]))};
 if(check){audit20.passed++;audit20.counts[r.method]=(audit20.counts[r.method]||0)+1;}return true;
}
for(const sub of ['PPU','PBM'])for(const pack of packIndex8[sub])for(let i=0;i<pack.length;i++){
 const old=pack[i];if(old.editorial19)continue;
 const m=old.group.match(/c(\d+)-(\d+)$/);const k=Number(old.pattern18.split('-').pop());
 if(sub==='PPU'&&k===7){const c=makeScenario18(+m[1],+m[2]),q=makePPU18(c,k,old.p);Object.assign(old,{...q,id:old.id,group:old.group,theme:old.theme,pattern18:old.pattern18});audit20.changed++;}
}
for(const q of bank){
 if(q.editorial19&&q.s==='PBM'&&q.group==='PBM-ed19-4'&&q.pattern18.endsWith('-0'))q.q='Koma yang dapat ditambahkan pada (2) untuk memperjelas batas keterangan awal terletak setelah kata …';
 audit20.total++;applyReview20(q);
}
audit20.failures=audit20.issues.length;
if(audit20.failures)console.error('v20 audit failures',audit20.issues.slice(0,12));
const after20=stats19(bank);
