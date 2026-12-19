// Bank 10.000: 220 soal dasar + varian tetap, dibangun deterministik tanpa API.
// Perubahan angka atau konteks tidak mengubah aturan bahasa; opsi dan alasan dibangun bersama.
const bankSeed=()=>{let a=927431;return ()=>{a=(Math.imul(a,1664525)+1013904223)>>>0;return a/4294967296}};
const bankRand=bankSeed();
const bankTake=a=>a[Math.floor(bankRand()*a.length)];
const bankContext=[
['perpustakaan kota','layanan peminjaman mandiri','pengunjung','menyelesaikan peminjaman tanpa bantuan','memahami cara memperpanjang masa pinjam'],
['sekolah','program tutor sebaya','siswa','menyelesaikan latihan dasar','menjelaskan alasan jawabannya'],
['pusat budaya','pameran sejarah interaktif','pengunjung','menemukan informasi koleksi','menghubungkan informasi dengan konteks sejarah'],
['kebun komunitas','pelatihan perawatan tanaman','peserta','mencatat pertumbuhan tanaman','menentukan penyebab perubahan pertumbuhan'],
['pusat pelatihan','kelas literasi digital','peserta','mengenali pesan mencurigakan','menjelaskan cara memeriksa kebenaran informasi'],
['komunitas baca','diskusi buku mingguan','anggota','merangkum isi bacaan','menilai argumen penulis'],
['museum','panduan pameran mandiri','pengunjung','mengidentifikasi benda koleksi','menafsirkan fungsi benda dalam konteks sejarah'],
['kelompok lingkungan','lokakarya pemilahan sampah','warga','membedakan sampah organik dan anorganik','menjaga kebiasaan pemilahan di rumah'],
['pusat seni','lokakarya menggambar','peserta','mengenali unsur komposisi','menerapkan unsur tersebut pada karya baru'],
['klub sains','latihan pengamatan cuaca','anggota','mencatat perubahan cuaca','membedakan pengamatan dan dugaan'],
['ruang belajar','kelas pengelolaan informasi','peserta','mengelompokkan sumber bacaan','menilai kredibilitas sumber'],
['komunitas bahasa','latihan membaca kritis','anggota','menemukan gagasan utama','mengenali asumsi yang tidak dinyatakan'],
['balai warga','pelatihan pengelolaan arsip','peserta','menemukan dokumen yang diperlukan','menentukan ketepatan pengelompokan arsip'],
['kelompok tani','pelatihan pengamatan tanah','anggota','mencatat kondisi tanah','menentukan hubungan kondisi tanah dan pertumbuhan'],
['taman edukasi','kegiatan pengenalan tumbuhan','pengunjung','mengenali jenis tumbuhan','menjelaskan perbedaan kebutuhan tumbuhan'],
['komunitas musik','kelas pengenalan ritme','anggota','mengenali pola ritme','menerapkan ritme dalam susunan baru'],
['pusat literasi','latihan menulis ringkasan','peserta','memilih informasi utama','menyusun ringkasan yang tidak mengubah makna'],
['klub fotografi','pelatihan dokumentasi','anggota','mengatur komposisi foto','memilih teknik sesuai tujuan dokumentasi'],
['kelompok relawan','pelatihan komunikasi publik','relawan','menyampaikan informasi pokok','menanggapi pertanyaan secara tepat'],
['pusat kerajinan','pelatihan desain sederhana','peserta','mengikuti petunjuk pembuatan','menyesuaikan rancangan dengan kebutuhan pengguna'],
['klub debat','latihan identifikasi argumen','anggota','membedakan fakta dan pendapat','menilai kekuatan alasan'],
['pusat pembelajaran','kelas pengelolaan jadwal','peserta','menyusun daftar kegiatan','menetapkan prioritas saat jadwal berubah'],
['galeri seni','kegiatan apresiasi karya','pengunjung','mengidentifikasi tema karya','menjelaskan hubungan bentuk dan tema'],
['komunitas sejarah','lokakarya penelusuran arsip','anggota','menemukan sumber primer','membandingkan kesaksian dari sumber berbeda']
];
function extendedReading(level){
 const [place,program,people,skill,deep]=bankTake(bankContext);
 const total=bankTake([40,50,60,70,80,90,100,120,150,160,180,200]);
 const before=15+Math.floor(bankRand()*(total/2-15)),after=before+5+Math.floor(bankRand()*(total-before-5));
 const phase=bankTake(['selama dua pekan','selama satu bulan','dalam tiga pertemuan','selama enam pekan','dalam empat pertemuan']);
 const limitation=bankTake([['belum mengukur kemampuan '+deep,'melakukan penilaian kemampuan '+deep],['belum menilai ketahanan kemampuan tersebut setelah kegiatan berakhir','melakukan pengujian ulang setelah kegiatan berakhir'],['belum membandingkan peserta dengan kelompok yang tidak mengikuti program','membandingkan hasil dengan kelompok pembanding yang setara']]);
 const p=`(1) Pengelola ${place} menjalankan ${program} ${phase}. (2) Dari ${total} ${people} yang sama, ${before} orang mampu ${skill} sebelum kegiatan dimulai. (3) Setelah kegiatan, jumlahnya meningkat menjadi ${after} orang. (4) Meskipun demikian, pengelola ${limitation[0]}. (5) Oleh sebab itu, hasil awal tersebut perlu ditafsirkan secara hati-hati sebelum program diperluas.`;
 const baseSteps=['Kalimat (1) menyebutkan program dan konteks.','Bandingkan hasil pada kalimat (2)–(3): '+before+' orang menjadi '+after+' orang.','Perhatikan batas bukti pada kalimat (4)–(5): '+limitation[0]+'.'];
 const errors=[
 [`Semua ${people} telah menguasai seluruh keterampilan yang diuji.`,'Hanya '+after+' dari '+total+' orang mencapai indikator yang diukur, bukan semua orang.'],
 [`Program terbukti sebagai satu-satunya penyebab perubahan kemampuan ${people}.`,'Data sebelum dan sesudah tidak membuktikan sebab tunggal; faktor lain belum dikendalikan.'],
 [`Jumlah ${people} yang mampu ${skill} menurun setelah kegiatan.`,'Bertentangan dengan kalimat (2)–(3): jumlah meningkat.'],
 [`Pengelola sebaiknya menghentikan penilaian karena tidak ada perubahan hasil.`,'Terjadi peningkatan dan kalimat (5) menghendaki kehati-hatian, bukan penghentian evaluasi.']
 ];
 const forms=level==='Sedang'?['main','title','relation','reference','fact']:['infer','support','evaluate','assumption','attitude'];
 const form=bankTake(forms);
 let topic,question,choices,reason;
 switch(form){
 case 'main':topic='Gagasan utama';question='Gagasan utama bacaan tersebut adalah …';choices=[[`Hasil awal ${program} menunjukkan peningkatan kemampuan, tetapi penilaian lanjutan diperlukan.`,'Meringkas tindakan, hasil, keterbatasan, dan implikasi.'],...errors];reason='Gagasan utama mencakup keseluruhan bacaan, bukan klaim yang melampaui data.';break;
 case 'title':topic='Judul bacaan';question='Judul paling tepat untuk bacaan tersebut adalah …';choices=[[`Hasil Awal dan Evaluasi Lanjutan ${program.split(" ").map((w,i)=>i>0&&["dan","di","ke","dari","untuk","dengan","yang","pada"].includes(w)?w:cap(w)).join(" ")}`,'Mencerminkan hasil sementara dan kebutuhan evaluasi.'],['Keberhasilan Mutlak Seluruh Peserta','Mengabaikan jumlah peserta yang belum berhasil.'],['Kegagalan Total Program Pelatihan','Tidak selaras dengan peningkatan hasil.'],['Penyebab Tunggal Perubahan Kemampuan','Teks tidak membuktikan penyebab tunggal.'],['Daftar Fasilitas dan Biaya Pelaksanaan','Biaya dan fasilitas bukan fokus bacaan.']];reason='Judul perlu mencerminkan fokus dan sudut pandang bacaan.';break;
 case 'relation':topic='Hubungan antarkalimat';question='Fungsi kalimat (4) dalam kaitannya dengan kalimat (3) adalah …';choices=[['Membatasi penafsiran hasil positif','Kalimat (4) menyebutkan hal yang belum dievaluasi.'],['Menjelaskan penyebab pasti kenaikan','Tidak membuktikan sebab.'],['Mengulang angka pada kalimat sebelumnya','Memperkenalkan informasi baru, bukan angka.'],['Menyimpulkan keberhasilan tanpa syarat','Menunjukkan keterbatasan.'],['Memperkenalkan program lain','Masih membicarakan program yang sama.']];reason='Meskipun demikian menandai pembatasan atas hasil positif.';break;
 case 'reference':topic='Kata rujukan';question='Frasa hasil awal tersebut pada kalimat (5) terutama merujuk pada …';choices=[[`Peningkatan jumlah ${people} yang mampu ${skill} dari ${before} menjadi ${after} orang.`,'Merujuk pada temuan perbandingan kalimat (2)–(3).'],[`Rencana perluasan ${program}.`,'Merupakan tindakan berikutnya, bukan hasil.'],['Keterbatasan evaluasi saja','Keterbatasan memengaruhi tafsiran hasil, bukan hasil itu sendiri.'],[`Jumlah keseluruhan ${people} sebelum kegiatan.`,'Total peserta bukan perubahan indikator.'],['Kemampuan yang belum pernah diukur','Tidak terdapat hasil pengukuran pada aspek tersebut.']];reason='Kata rujukan tersebut mengacu pada informasi konkret sebelumnya.';break;
 case 'fact':topic='Pernyataan sesuai teks';question='Pernyataan yang sesuai dengan bacaan adalah …';choices=[[`Jumlah ${people} yang mampu ${skill} bertambah sebanyak ${after-before} orang.`,'Selisih hasil yang dicatat: '+after+' − '+before+' = '+(after-before)+'.'],...errors];reason='Pernyataan yang sesuai harus dapat diperiksa dengan informasi yang eksplisit.';break;
 case 'infer':topic='Inferensi';question='Simpulan paling dapat dipertanggungjawabkan adalah …';choices=[[`Terjadi peningkatan pada indikator yang diukur, tetapi keberhasilan ${program} secara menyeluruh belum dapat dipastikan.`,'Menjaga simpulan dalam cakupan data sekaligus mengakui keterbatasan.'],...errors];reason='Inferensi merupakan simpulan berdasarkan bukti, bukan generalisasi mutlak.';break;
 case 'support':topic='Evaluasi informasi';question='Informasi tambahan yang paling relevan untuk menutup keterbatasan pada kalimat (4) adalah …';choices=[[cap(limitation[1]),'Langsung menjawab hal yang belum diketahui.'],['Daftar nama peserta','Tidak mengukur aspek yang belum diketahui.'],['Foto ruang pelatihan','Tidak menunjukkan hasil evaluasi.'],['Pendapat pengelola bahwa program pasti berhasil','Pendapat bukan bukti pengukuran.'],['Biaya program lain yang berbeda tujuan','Tidak menilai keterbatasan program ini.']];reason='Bukti pelengkap harus menjawab celah informasi yang disebutkan.';break;
 case 'evaluate':topic='Evaluasi informasi';question='Mengapa klaim bahwa program menyebabkan seluruh peningkatan belum kuat?';choices=[['Perbandingan hasil sebelum dan sesudah belum menyingkirkan semua penyebab lain.','Kenaikan indikator tidak secara otomatis mengisolasi pengaruh program.'],['Karena jumlah peserta pasti berkurang','Teks menggunakan peserta yang sama.'],['Karena hasil sesudah kegiatan lebih kecil','Data menunjukkan hasil sesudah lebih besar.'],['Karena program tidak pernah dijalankan','Kalimat (1) menyatakan program dijalankan.'],['Karena perubahan angka selalu tidak bermakna','Perubahan dapat bermakna, tetapi bukan bukti sebab tunggal.']];reason='Korelasi atau perubahan sebelum–sesudah perlu dibedakan dari pembuktian kausal.';break;
 case 'assumption':topic='Asumsi bacaan';question='Asumsi yang diperlukan ketika membandingkan hasil pada kalimat (2) dan (3) adalah …';choices=[['Kriteria penilaian kemampuan sebelum dan sesudah kegiatan cukup sebanding.','Jika ukuran berubah, kenaikan angka tidak tentu mencerminkan kenaikan kemampuan.'],['Semua peserta memiliki kemampuan awal identik','Perbandingan total tidak mensyaratkan kemampuan awal identik.'],['Semua peserta pasti mencapai hasil akhir yang sama','Data menunjukkan hanya sebagian yang mencapai indikator.'],['Tidak diperlukan pengukuran kemampuan','Perbandingan bergantung pada pengukuran.'],['Program harus dilaksanakan di tempat lain','Tidak diperlukan untuk membandingkan dua hasil yang tersedia.']];reason='Perbandingan yang bermakna mengandaikan ukuran yang sebanding.';break;
 default:topic='Sikap penulis';question='Sikap penulis terhadap hasil program paling tepat digambarkan sebagai …';choices=[['Mengakui peningkatan sambil tetap kritis terhadap batas bukti','Teks mengakui hasil dan mengingatkan perlunya kehati-hatian.'],['Menolak seluruh temuan','Kalimat (3) mengakui peningkatan.'],['Yakin keberhasilan mutlak','Berlawanan dengan kalimat (4)–(5).'],['Tidak memedulikan evaluasi','Teks menyoroti perlunya evaluasi.'],['Menyimpulkan semua program serupa gagal','Tidak didukung oleh teks.']];reason='Sikap penulis tercermin dari pengakuan manfaat dan kehati-hatian dalam menilai bukti.';
 }
 return qRich('PPU',topic,level,p,question,choices,reason,'Pemahaman bacaan — '+topic,baseSteps);
}
// Dua atau tiga kaidah disunting bersama pada tingkat sulit; urutan kesalahan bervariasi.
function extendedEditing(level){
 const n=bankTake(names),obj=bankTake(objects),place=bankTake(places),[geo,gname]=bankTake(geos),[x,y,z]=bankTake(lists).split('|');
 const form=bankTake(['space','comma','capital','repeat','effective','colon','compound','pronoun','particle','money']);
 let good,wrong,why,topic,steps,rule;
 const pair=(a,b)=>[a,b];
 switch(form){
 case 'space':topic='Kata depan';good=`${obj[0].toUpperCase()+obj.slice(1)} itu disimpan di ${place} oleh ${n}.`;wrong=[pair(good.replace('disimpan','di simpan'),'Awalan di- pada verba pasif harus dirangkai.'),pair(good.replace('di '+place,'di'+place),'Kata depan di menunjukkan tempat dan harus dipisah.'),pair(good.replace('disimpan','di-simpan'),'Imbuhan biasa tidak memakai tanda hubung.'),pair(good.replace('disimpan','di simpan').replace('di '+place,'di'+place),'Awalan dan kata depan sama-sama salah ditulis.')];steps=['Bedakan verba pasif disimpan dari kata depan di.','Gabungkan awalan dengan verba; pisahkan kata depan dari lokasi.'];break;
 case 'comma':topic='Tanda koma';good=`Setelah ${n} tiba, panitia menyiapkan ${x}, ${y}, dan ${z}.`;wrong=[pair(good.replace('tiba,','tiba'),'Anak kalimat yang mendahului induk kalimat perlu koma.'),pair(good.replace(', dan',' dan'),'Perincian tiga unsur memakai koma sebelum dan.'),pair(good.replace('panitia menyiapkan','panitia, menyiapkan'),'Koma tidak memisahkan subjek dari predikat.'),pair(good.replace('tiba,','tiba').replace(', dan',' dan'),'Koma sesudah anak kalimat dan dalam perincian belum tepat.')];steps=['Tentukan anak kalimat waktu dan induk kalimat.','Periksa tiga unsur perincian dan posisi koma.'];break;
 case 'capital':topic='Huruf kapital';good=`${n} menulis artikel berjudul “Mengenal ${geo} ${gname} dan Lingkungannya”.`;wrong=[pair(good.replace(' dan ',' Dan '),'Kata tugas dan di tengah judul tetap nonkapital.'),pair(good.replace('Mengenal','mengenal'),'Kata pertama judul wajib kapital.'),pair(good.replace(gname,gname.toLowerCase()),'Nama diri geografis harus kapital.'),pair(good.replace('Lingkungannya','lingkungannya'),'Kata utama dalam judul harus diawali kapital.')];steps=['Tandai kata utama dan nama diri dalam judul.','Kata tugas di tengah judul bukan unsur yang dikapitalisasi.'];break;
 case 'repeat':topic='Tanda hubung';good=`${n} menata ${obj}-${obj} di ${place}.`;wrong=[pair(good.replace(obj+'-'+obj,obj+' '+obj),'Kata ulang utuh dihubungkan dengan tanda hubung.'),pair(good.replace(obj+'-'+obj,obj+obj),'Bentuk ulang utuh tidak ditulis serangkai tanpa tanda hubung.'),pair(good.replace('di '+place,'di'+place),'Kata depan di harus dipisah dari tempat.'),pair(good.replace(obj+'-'+obj,obj+'–'+obj),'Tanda pisah bukan tanda hubung bentuk ulang.')];steps=['Kenali bentuk ulang utuh.','Gunakan tanda hubung dan pisahkan kata depan di.'];break;
 case 'effective':topic='Kalimat efektif';good=`${n} meminta peserta menata ${obj} dan menyiapkan ${x}.`;wrong=[pair(good.replace('menyiapkan','persiapan'),'Unsur kedua tidak sejajar dengan verba menata.'),pair(good.replace('meminta','meminta agar supaya'),'Agar dan supaya memiliki fungsi yang sama, tidak perlu dipakai bersama.'),pair(good.replace('peserta','para peserta-peserta'),'Penanda jamak ganda tidak efektif.'),pair(good.replace('dan menyiapkan','dan mengenai penyiapan'),'Unsur kedua tidak paralel dan mengenai tidak diperlukan.')];steps=['Identifikasi subjek, predikat, dan dua kegiatan.','Gunakan bentuk verba yang sejajar dan hilangkan penanda berlebih.'];break;
 case 'colon':topic='Tanda titik dua';good=`${n} membawa tiga barang: ${x}, ${y}, dan ${z}.`;wrong=[pair(good.replace('tiga barang:','tiga barang'),'Pernyataan lengkap yang langsung diikuti perincian memerlukan tanda titik dua.'),pair(good.replace('membawa tiga barang:','membawa:'),'Titik dua tidak memisahkan predikat dari objek yang melengkapinya.'),pair(good.replace('barang:','barang:').replace(', dan',' dan'),'Koma sebelum dan diperlukan dalam perincian tiga unsur.'),pair(good.replace('tiga barang:','tiga: barang'),'Titik dua tidak boleh memutus frasa nominal tiga barang.')];steps=['Periksa apakah pernyataan sebelum perincian sudah lengkap.','Pisahkan perincian dengan titik dua dan koma secara tepat.'];break;
 case 'compound':topic='Kata turunan';good=`${n} bekerja sama dengan panitia untuk menyusun pertanggungjawaban kegiatan di ${place}.`;wrong=[pair(good.replace('bekerja sama','bekerjasama'),'Gabungan kata dengan awalan saja tetap dipisah.'),pair(good.replace('pertanggungjawaban','pertanggung jawaban'),'Gabungan kata dengan awalan dan akhiran sekaligus ditulis serangkai.'),pair(good.replace('pertanggungjawaban','per-tanggungjawaban'),'Imbuhan tidak memerlukan tanda hubung pada bentuk ini.'),pair(good.replace('bekerja sama','bekerjasama').replace('pertanggungjawaban','pertanggung jawaban'),'Kedua kaidah gabungan kata dilanggar.')];steps=['Identifikasi dasar kerja sama dan tanggung jawab.','Awalan saja berbeda dari awalan dan akhiran sekaligus.'];break;
 case 'pronoun':topic='Kata ganti';good=`“${cap(obj)}ku sudah kusimpan di ${place},” kata ${n}.`;wrong=[pair(good.replace(obj[0].toUpperCase()+obj.slice(1)+'ku',cap(obj)+' ku'),'Kata ganti -ku ditulis serangkai dengan kata sebelumnya.'),pair(good.replace('kusimpan','ku simpan'),'Kata ganti ku- ditulis serangkai dengan kata setelahnya.'),pair(good.replace('di '+place,'di'+place),'Kata depan di dipisah dari lokasi.'),pair(good.replace('kusimpan','ku-simpan'),'Kata ganti ku- tidak memerlukan tanda hubung di sini.')];steps=['Bedakan bentuk terikat -ku dan ku-.','Periksa pula penulisan kata depan.'];break;
 case 'particle':topic='Partikel';good=`Siapa pun boleh meminta ${obj} kepada ${n} di ${place}.`;wrong=[pair(good.replace('Siapa pun','Siapapun'),'Partikel pun dalam konteks siapa pun ditulis terpisah.'),pair(good.replace('Siapa pun','Siapa-pun'),'Partikel pun tidak memakai tanda hubung.'),pair(good.replace('di '+place,'di'+place),'Di sebagai kata depan harus terpisah.'),pair(good.replace('Siapa pun','Siapapun').replace('di '+place,'di'+place),'Partikel serta kata depan salah ditulis.')];steps=['Bedakan partikel pun bebas dari bentuk konjungsi padu seperti meskipun.','Pisahkan pun pada siapa pun serta kata depan di.'];break;
 default:topic='Angka dan bilangan';let val=(20+Math.floor(bankRand()*180))*1000,fmt=val.toLocaleString('id-ID')+',00';good=`${n} membayar Rp${fmt} untuk membeli ${obj}.`;wrong=[pair(good.replace('Rp','Rp.'),'Lambang rupiah tidak diikuti titik.'),pair(good.replace('Rp','Rp '),'Lambang rupiah ditulis tanpa spasi sebelum angka.'),pair(good.replace(fmt,val.toLocaleString('en-US')+'.00'),'Format Indonesia memakai titik ribuan dan koma desimal.'),pair(good.replace('Rp','Rp. '),'Titik dan spasi setelah Rp tidak tepat.')];steps=['Lambang Rp dirangkai tanpa titik atau spasi.','Gunakan titik untuk ribuan dan koma untuk desimal.'];
 }
 rule=topic==='Kalimat efektif'?'Tata bahasa — keparalelan dan kehematan':'EYD V — '+topic;
 why='Bentuk yang tepat: '+good+' '+steps.join(' ');
 let bad=bankTake(wrong)[0],choices=[[good,'Seluruh unsur telah sesuai kaidah. '+steps.join(' ')],...wrong];
 if(level==='Sulit'){
  // Tugas penyuntingan lintas kalimat: kaidah utama dan kaidah kata depan/partikel.
  const second=`Siapa pun boleh meminta penjelasan kepada ${n} di ${place}.`;
  const errA=second.replace('Siapa pun','Siapapun'),errB=second.replace('di '+place,'di'+place);
  const firstErr=wrong[0],otherErr=wrong[1];
  const full=good+' '+second;
  const pairs=[[full,'Memperbaiki penulisan pada kalimat (2) dan (3), tanpa mengubah informasi. '+steps.join(' ')],
    [firstErr[0]+' '+second,firstErr[1]+' Kalimat (3) sudah tepat.'],
    [good+' '+errA,'Kalimat (2) sudah tepat, tetapi partikel pun harus terpisah pada siapa pun.'],
    [good+' '+errB,'Kalimat (2) sudah tepat, tetapi di sebagai kata depan harus ditulis terpisah.'],
    [otherErr[0]+' '+errA,otherErr[1]+' Selain itu, penulisan siapa pun pada kalimat (3) salah.']];
  const passage=`(1) Sebuah naskah kegiatan sedang diperiksa. (2) ${firstErr[0]} (3) ${errA} (4) Penyunting harus mempertahankan makna asli.`;
  return qRich('PBM',topic,level,passage,'Perbaikan kalimat (2) dan (3) yang tepat secara berturut-turut adalah …',pairs,why+' Kalimat (3) juga harus memakai bentuk siapa pun serta kata depan di yang terpisah.',rule+'; EYD V — Partikel dan kata depan',[...steps,'Pada kalimat (3), pisahkan partikel pun dan kata depan di dari kata berikutnya.'],officialEYD);
 }
 return qRich('PBM',topic,level,'Kalimat dalam draf: '+bad,'Manakah bentuk hasil penyuntingan yang tepat?',choices,why,rule,steps,topic==='Kalimat efektif'?null:officialEYD);
}
// V8 membangun bank hanya sekali melalui curriculum.js.
const bankIndex=new Map();
for(const q of bank){for(const t of ['*',q.t]){const k=q.s+'|'+q.level+'|'+t;if(!bankIndex.has(k))bankIndex.set(k,[]);bankIndex.get(k).push(q)}}
function massPool(s,l,t){return bankIndex.get(s+'|'+l+'|'+(t||'*'))||[]}
const legacyTierCandidate=tierCandidate;
tierCandidate=function(sub,level,topic=null){
 const pool=massPool(sub,level,topic);
 // Generator tetap menambah variasi, dengan pilihan dari bank sebagai fallback.
 if(Math.random()<0.25&&!topic){
  if(level==='Mudah')return {...bankTake(sub==='PPU'?pp:pb)(),level};
  return sub==='PPU'?extendedReading(level):extendedEditing(level);
 }
 return pool.length?shuffleQuestion(pick(pool)):legacyTierCandidate(sub,level,topic);
};
tierSession=function(sub,n,topic='Semua materi',source='generator',difficulty='Campuran'){
 let qs=[],seen=new Set(),repeat=0,recent=[];try{recent=JSON.parse(localStorage.getItem('utbkstudio-recent-questions-v6')||'[]');if(!Array.isArray(recent))recent=[]}catch{}
 const recentSet=new Set(recent),t=topic==='Semua materi'?null:topic;
 const combos=mix((sub==='Campuran'?['PPU','PBM']:[sub]).flatMap(s=>(difficulty==='Campuran'?LEVELS:[difficulty]).map(level=>({s,level,pool:massPool(s,level,t)}))).filter(c=>c.pool.length));
 if(!combos.length)throw Error('Tidak ada soal pada filter ini.');
 for(let i=0;i<n;i++){
  const {s,level,pool}=combos[i%combos.length];let q,best;
  for(let j=0;j<90;j++){q=source==='bank'?shuffleQuestion(pick(pool)):tierCandidate(s,level,t);const sig=signature(q);if(!seen.has(sig)){best=q;if(!recentSet.has(sig))break}}
  q=best||q;const sig=signature(q);if(seen.has(sig))repeat++;seen.add(sig);recentSet.add(sig);qs.push(q);
 }
 try{localStorage.setItem('utbkstudio-recent-questions-v6',JSON.stringify([...recentSet].slice(-600)))}catch{}
 return {qs:mix(qs),repeat};
};
