/* v18 rebuild: every canonical question is built from the original reference-style engine.
   Catalogue identifiers carry a new generation code. No source passages or options are reproduced. */
const upper18=s=>s[0].toLocaleUpperCase('id')+s.slice(1);
const lower18=s=>s[0].toLocaleLowerCase('id')+s.slice(1);
const refCorpus18={PPU:{groups:800,lexical:600,hypothetical:400},PBM:{groups:1000}};
const eq18=(a,b)=>a===b?0:a>b?1:-1;
const compare18=(a,b,A,B,name)=>eq18(a,b)===0?A+' dan '+B+' menghasilkan jumlah '+name+' yang sama':(a>b?A:B)+' menghasilkan '+name+' lebih banyak daripada '+(a>b?B:A);
function makeScenario18(ci,v){
 const [theme,team,goal,A,B,metric,caveat,next,title]=CASES18[ci],frame=v%5,variant=Math.floor(v/5), base=6+(ci*3+variant*2)%5, delta=2+(ci+variant)%4;
 let x=base,y=base+delta;if(variant===1){[x,y]=[y,x]}if(variant===2)y=x;if(variant>=3){x=base+delta;y=base+Math.max(1,delta-1);if(ci%2)[x,y]=[y,x]}
 if(variant>=5){x=3+(ci*3+variant*7)%16;y=3+(ci*7+Math.floor(variant/3)*5+variant)%16;}
 const mark=['menelusuri','menelaah','memilah','menghimpun','mencermati'][frame];
 const glossary=[['mencari dan mengikuti jejak informasi','menetapkan aturan baru','menghapus data lama','menolak catatan berbeda','menggantikan seluruh catatan'],['mempelajari dengan cermat','menerbitkan pengumuman','mengubah isi secara bebas','mengabaikan perbedaan','mengumpulkan tanpa memeriksa'],['memisahkan menurut kategori','menghapus semua kategori','menggabungkan tanpa pembeda','menebak hasil akhir','mengganti nama kegiatan'],['mengumpulkan berbagai informasi','menyebarkan tanpa seleksi','membatasi seluruh informasi','memecah alat menjadi komponen','mengesampingkan hasil'],['memperhatikan dengan saksama','menetapkan kesimpulan sebelum mengamati','menghilangkan seluruh bukti','menyalin tanpa membaca','mengubah sasaran kegiatan']][frame];
 let s2='',s3='',s4='',claim='',wrong='',evidence='',title2=title,limit='';let datum={x,y};
 if(frame===0){
  s2='Pengamat menggunakan '+A+' dan '+B+' pada dua kelompok tugas yang masing-masing terdiri atas 20 percobaan.';
  s3='Pada kelompok '+A+', terdapat '+x+' '+metric+'.';
  s4='Pada kelompok '+B+', terdapat '+y+' '+metric+'.';
  claim=compare18(x,y,A,B,metric);wrong=x===y?A+' menghasilkan lebih banyak '+metric+' daripada '+B:y>x?A+' menghasilkan lebih banyak '+metric+' daripada '+B:B+' menghasilkan lebih banyak '+metric+' daripada '+A;
  evidence='Bandingkan jumlah hasil pada (3) dan (4): '+x+' dengan '+y+'. Jumlah percobaan kedua kelompok sama, yaitu 20.';
  limit='hasil pengamatan pada kelompok tugas yang berbeda';
 }else if(frame===1){
  const startA=3+(ci%4),startB=4+(ci%3),endA=startA+x,endB=startB+y;datum={startA,startB,endA,endB,x,y};
  s2='Dua tahap pencatatan dilakukan untuk mengetahui perubahan hasil penggunaan '+A+' dan '+B+'.';
  s3=upper18(A)+' menghasilkan '+startA+' '+metric+' pada tahap awal dan '+endA+' pada tahap berikutnya.';
  s4=upper18(B)+' menghasilkan '+startB+' '+metric+' pada tahap awal dan '+endB+' pada tahap berikutnya.';
  claim=x===y?'kedua metode mengalami pertambahan hasil yang sama':(x>y?A:B)+' mengalami pertambahan hasil yang lebih besar';wrong=x===y?B+' mengalami pertambahan hasil yang lebih besar':(x>y?B:A)+' mengalami pertambahan hasil yang lebih besar';
  evidence='Pertambahan '+A+' = '+endA+' − '+startA+' = '+x+'; pertambahan '+B+' = '+endB+' − '+startB+' = '+y+'. Bandingkan perubahan, bukan angka akhir saja.';
  limit='kesetaraan kondisi pada kedua tahap';
 }else if(frame===2){
  const missA=20-x,missB=20-y;datum={missA,missB,x,y};
  s2='Tim memeriksa kekurangan hasil dari '+A+' dan '+B+'; setiap metode dinilai melalui 20 percobaan.';
  s3='Sebanyak '+missA+' percobaan menggunakan '+A+' belum mencapai kriteria '+metric+'.';
  s4='Sebanyak '+missB+' percobaan menggunakan '+B+' belum mencapai kriteria tersebut.';
  claim=compare18(x,y,A,B,metric);wrong=x===y?B+' lebih banyak mencapai kriteria':(x>y?B:A)+' lebih banyak mencapai kriteria';
  evidence='Hasil yang mencapai kriteria = 20 dikurangi yang belum mencapai kriteria: '+x+' untuk '+A+' dan '+y+' untuk '+B+'.';
  limit='alasan kegagalan masing-masing percobaan';
 }else if(frame===3){
  s2='Tim meminta peserta memilih cara yang lebih mereka sukai antara '+A+' dan '+B+' tanpa menguji kualitas hasilnya.';
  s3='Sebanyak '+x+' peserta memilih '+A+'.';
  s4='Sebanyak '+y+' peserta memilih '+B+'.';
  claim=x===y?'kedua cara memperoleh jumlah pilihan peserta yang sama':(x>y?A:B)+' lebih banyak dipilih peserta daripada '+(x>y?B:A);wrong=x===y?A+' lebih banyak dipilih peserta':(x>y?B:A)+' lebih banyak dipilih peserta';
  evidence='Data (3) dan (4) mengukur pilihan: '+x+' dibandingkan '+y+'. Preferensi bukan bukti efektivitas.';
  limit='hubungan antara pilihan peserta dan kualitas hasil';
 }else{
  const a2=variant%2===0?y:x+1,b2=variant%2===0?x:y+1;datum={x,y,a2,b2};
  s2='Tim mencatat '+metric+' melalui '+A+' dan '+B+' pada dua periode yang masing-masing mencakup 20 percobaan per metode.';
  s3='Pada periode pertama, jumlah hasil '+A+' adalah '+x+', sedangkan jumlah hasil '+B+' adalah '+y+'.';
  s4='Pada periode kedua, jumlah hasilnya berubah menjadi '+a2+' untuk '+A+' dan '+b2+' untuk '+B+'.';
  const d1=eq18(x,y),d2=eq18(a2,b2);
  claim=d1===d2?(d1===0?'kedua metode setara pada kedua periode':(d1>0?A:B)+' unggul pada kedua periode'):'urutan hasil kedua metode tidak konsisten pada dua periode';
  wrong=d1===d2?'urutan hasil kedua metode berubah pada periode kedua':(d1>=0?A:B)+' unggul pada kedua periode';
  evidence='Periode pertama: '+x+' dan '+y+'; periode kedua: '+a2+' dan '+b2+'. Periksa apakah hubungan lebih besar, lebih kecil, atau sama berubah.';
  limit='faktor yang berubah dari periode pertama ke periode kedua';
 }
 const idiom=['pijakan awal','pintu masuk','cermin','jembatan','bekal'][frame], idiomMeaning=['dasar untuk pertimbangan berikutnya','awal untuk memahami persoalan','gambaran keadaan','penghubung menuju pemahaman lebih lanjut','persiapan untuk langkah berikutnya'][frame];
 const phrase=PHRASE_NA18[(ci+v)%PHRASE_NA18.length];const s=[team+' berupaya '+goal+'.',s2,s3,s4,'Namun, '+caveat+' dan '+limit+' belum diperiksa lebih lanjut.','Pada pertemuan berikutnya, '+lower18(team)+' akan memeriksa '+caveat+'.',upper18(phrase)+' menjadi '+idiom+' untuk '+mark+' hasil kegiatan secara lebih menyeluruh.','Pertimbangan tersebut mencegah penarikan kesimpulan yang terlalu luas.'];
 return {ci,v,theme,team,goal,A,B,metric,caveat,next,title,frame,variant,mark,glossary,idiom,idiomMeaning,phrase,s,claim,wrong,evidence,limit,datum};
}
const passage18=s=>s.map((t,i)=>'('+(i+1)+') '+t).join(' ');
function question18(sub,topic,level,p,stem,optionPairs,rule='Analisis teks dan tata bahasa',steps=[]){
 const correct=optionPairs[0],src=rule.startsWith('EYD')?'https://ejaan.kemendikdasmen.go.id/':rule.includes('KBBI')?'https://kbbi.kemendikdasmen.go.id/':null;
 return {...qRich(sub,topic,level,p,stem,optionPairs,correct[1],rule,steps.length?steps:['Tentukan fokus pertanyaan.',correct[1],'Periksa pengecoh dengan bukti teks atau kaidah.'],src),bankVersion:18};
}
const r18=(text,reason)=>[text,reason];
function makePPU18(c,k,p){
 const {A,B,team,goal,metric,caveat,next,title,s,claim,wrong,evidence,mark,glossary,idiom,idiomMeaning,frame}=c;
 const Q=(t,l,stem,o,rule,steps)=>question18('PPU',t,l,p,stem,o,rule,steps);
 switch(k){
 case 0:return Q('Makna kontekstual','Mudah','Makna kata '+mark+' pada kalimat (7) paling dekat dengan …',glossary.map((o,i)=>r18(o,i===0?'Konteks (7) menyatakan usaha memahami hasil secara terperinci, bukan mengubah data.': 'Makna “'+o+'” tidak menyatakan kegiatan '+mark+' terhadap hasil pengamatan.')),'KBBI dan konteks');
 case 1:return Q('Makna kias','Sedang','Ungkapan '+idiom+' pada kalimat (7) digunakan untuk menyatakan …',[r18(idiomMeaning,'Temuan digunakan untuk langkah analisis lanjutan, bukan benda secara harfiah.'),r18('tempat fisik untuk menyimpan hasil','Ungkapan tidak merujuk ke lokasi.'),r18('hasil akhir yang tidak perlu diperiksa','Kalimat (5) dan (6) menekankan tindak lanjut.'),r18('penghalang yang menghentikan kegiatan','Temuan membuka kemungkinan analisis lanjutan.'),r18('alat untuk mengukur seluruh percobaan','Tidak ditemukan alat baru dalam kalimat (7).')],'KBBI dan konteks');
 case 2:return Q('Hubungan antarkalimat','Sedang','Hubungan kalimat (5) dengan kalimat (3) dan (4) adalah …',[r18('pembatasan terhadap penafsiran hasil','Kata namun mengenalkan faktor yang belum diperiksa, sehingga data tidak digeneralisasi.'),r18('perincian angka pengamatan','Kalimat (5) tidak menambah angka.'),r18('penyebab yang telah terbukti','Faktor belum diperiksa sehingga belum terbukti sebagai sebab.'),r18('penolakan terhadap keberadaan data','Hasil tidak dibatalkan; keterbatasan dinyatakan.'),r18('definisi metode pengamatan','Definisi metode tidak diberikan.')]);
 case 3:return Q('Simpulan bacaan','Sulit','Simpulan berdasarkan kalimat (3)–(5) yang tepat adalah …',[r18(upper18(claim)+', tetapi penilaian masih terbatas pada data yang ada.',evidence+' Kalimat (5) membatasi simpulan.'),r18(upper18(wrong)+'.','Perbandingan tidak sesuai. '+evidence),r18('Seluruh peserta terbukti berhasil menggunakan '+A+'.','Teks tidak menyatakan keberhasilan semua peserta.'),r18('Perbedaan hasil disebabkan sepenuhnya oleh '+caveat+'.','Faktor tersebut belum diperiksa.'),r18('Tim tidak memperoleh informasi yang dapat digunakan sama sekali.','Temuan awal tetap dapat digunakan secara terbatas.')],'Analisis bukti bacaan',['Baca dua kelompok data pada (3)–(4).',evidence,'Periksa batas generalisasi pada (5).']);
 case 4:return Q('Gagasan utama','Sedang','Gagasan utama bacaan adalah …',[r18('Penilaian atas cara untuk '+goal+' memerlukan perbandingan dan pemeriksaan lanjutan.','Kalimat (1) menyatakan tujuan, (2)–(4) hasil pengamatan, dan (5)–(8) batas serta tindak lanjut.'),r18('Peran '+caveat+' sebagai penyebab tunggal hasil.','Penyebab tunggal tidak terbukti.'),r18('Penggantian seluruh '+A+' dengan '+B+'.','Tidak ada keputusan mengganti metode.'),r18('Tata cara membuat '+A+' dan '+B+'.','Teks tidak menjelaskan proses pembuatan.'),r18('Kegiatan '+team+' di masa lalu.','Teks berfokus pada pengamatan dan rencana tindak lanjut.')]);
 case 5:return Q('Kata rujukan','Mudah','Frasa Pertimbangan tersebut pada kalimat (8) merujuk pada …',[r18('penggunaan temuan awal secara hati-hati untuk menelusuri hasil lebih lanjut','(5)–(7) menguraikan keterbatasan, rencana dan fungsi temuan.'),r18('penghapusan semua hasil pengamatan','Tidak ada penghapusan.'),r18('keputusan menetapkan satu metode sebagai pemenang','Tidak ada keputusan akhir.'),r18('penetapan '+caveat+' sebagai satu-satunya faktor','Faktor belum diperiksa.'),r18('penggantian sasaran kegiatan','Sasaran pada (1) tidak berubah.')]);
 case 6:return Q('Makna tersirat','Sulit','Apa yang tersirat jika '+caveat+' ternyata berbeda pada kedua kelompok atau periode?',[r18('Perbandingan perlu ditafsirkan dengan mempertimbangkan faktor tersebut.','Kalimat (5) menempatkan faktor itu sebagai hal yang belum diperiksa; akibat potensial tidak boleh diabaikan.'),r18('Perbedaan faktor itu pasti menjelaskan seluruh hasil.','Kemungkinan tidak sama dengan kepastian sebab.'),r18('Semua hasil wajib dianggap tidak pernah ada.','Perbedaan konteks menuntut kehati-hatian, bukan membatalkan data.'),r18('Jumlah catatan otomatis akan menjadi sama.','Tidak ada mekanisme yang menjamin kesamaan.'),r18('Pengamatan berikutnya tidak lagi diperlukan.','Kalimat (6) menunjukkan perlunya tindak lanjut.')]);
 case 7:return Q('Evaluasi informasi','Sulit','Informasi tambahan yang paling relevan untuk menguji keterbatasan dalam kalimat (5) adalah …',[r18('data tentang '+caveat+' pada setiap kelompok atau periode yang dibandingkan','Data itu menguji faktor yang eksplisit belum diperiksa.'),r18('tanggal pendirian '+lower18(team),'Tidak menguji faktor yang dibatasi.'),r18('jumlah seluruh kegiatan di luar pengamatan','Jumlah kegiatan lain tidak menguji perbandingan.'),r18('warna perlengkapan yang tidak dipakai','Tidak berkaitan dengan faktor pengamatan.'),r18('nama seluruh peserta dari kegiatan yang berbeda','Daftar nama bukan pengukuran faktor yang disebutkan.')]);
 case 8:return Q('Asumsi bacaan','Sulit','Rencana pada kalimat (6) paling masuk akal jika …',[r18('informasi yang diperoleh dari tindak lanjut dapat membantu menilai keterbatasan pengamatan','Rencana berfungsi memperkaya dasar penilaian, bukan menjamin hasil tertentu.'),r18('kedua metode telah terbukti selalu setara','Kesetaraan tidak menjadi syarat tindak lanjut.'),r18('seluruh hasil awal pasti keliru','Hasil awal hanya terbatas, bukan otomatis salah.'),r18('faktor yang belum diperiksa tidak mungkin berpengaruh','Bertentangan dengan alasan memeriksa faktor.'),r18('tujuan kegiatan sudah tidak diperlukan','Tujuan justru mendasari rencana.')]);
 case 9:{
  const ans=PATTERN_NA18[(c.ci+c.v*2)%PATTERN_NA18.length],others=chooseCycle18(PATTERN_OTHER18,4,(c.ci+c.v)%PATTERN_OTHER18.length);
  return Q('Pola frasa','Sedang','Kelompok kata yang memiliki pola gramatikal sama dengan '+c.phrase+' pada kalimat (7) adalah …',[r18(ans,'Keduanya berinti nomina dan diterangkan unsur pewatas sesudahnya.'),...others]);
 }
 case 10:case 11:{
  const [base,answer,why,opts,reasons]=RELATION18[(c.ci*3+c.v+k)%RELATION18.length];
  return Q(k===10?'Hubungan antarkata':'Analogi kata',k===10?'Sedang':'Sulit','Hubungan makna pasangan “'+base+'” paling sepadan dengan …',[r18(answer,why),...opts.map((o,i)=>r18(o,reasons[i]))]);
 }
 case 12:return Q('Hubungan antarkalimat','Sulit','Manakah pernyataan yang paling tepat tentang fungsi kalimat (6) dalam alur penalaran?',[r18('menawarkan tindak lanjut setelah batas pengamatan disebutkan','Kalimat (5) menyebut keterbatasan; (6) menyatakan rencana untuk melengkapi informasi.'),r18('membuktikan bahwa '+caveat+' telah dikendalikan','Rencana belum merupakan pelaksanaan.'),r18('mengulang angka pada kalimat (3)','Tidak ada pengulangan angka.'),r18('memperkenalkan tujuan yang bertentangan dengan kalimat (1)','Rencana mendukung tujuan awal.'),r18('menghapus kebutuhan membandingkan data','Tindak lanjut justru melengkapi penilaian.')]);
 case 13:return Q('Makna tersirat','Sulit','Pernyataan apa yang tidak dapat disimpulkan dari perbandingan dalam bacaan?',[r18('Metode yang lebih baik menurut data tersebut akan selalu lebih baik pada semua kondisi.','Generalisasi melampaui kelompok atau periode yang diamati; (5) menyebut keterbatasan.'),r18('Kedua cara telah menjadi objek pengamatan.','Kalimat (2) memperkenalkan dua cara.'),r18('Ada informasi yang masih perlu diperiksa.','Kalimat (5) menyatakannya.'),r18('Tim merencanakan tindak lanjut.','Kalimat (6) menyatakan rencana.'),r18('Temuan awal merupakan bagian dari proses memahami hasil.','Kalimat (7) menegaskan fungsi temuan.')]);
 case 14:{
   const o=SYN18[(c.ci+c.v)%SYN18.length];
   return Q('Pola kalimat','Sedang','Kalimat yang memiliki susunan fungsi sintaksis sama dengan kalimat (6) adalah …',o.map((v,i)=>r18(v,['Kalimat (6) dan pilihan ini berpola K–S–P–O: keterangan waktu/tempat, subjek, predikat transitif, objek.','Berpola S–P–O–K; keterangan berada di akhir.','Berpola K–S–P; tidak memiliki objek.','Tidak memiliki objek verba transitif; pola berakhir pada predikat atau pelengkap.','Pola diawali subjek, bukan keterangan.'][i])));
 }

 }
}
function draftPBM18(c,hasGap){
 const s=c.s.slice();s[4]='Namun '+c.caveat+' dan '+c.limit+' belum diperiksa lebih lanjut.';
 s[5]='Pada pertemuan berikutnya, '+lower18(c.team)+' memeriksa '+c.caveat+'.';
 s[6]=hasGap?'[Kalimat rumpang]':'Catatan tambahan akan membantu tim menilai hasil dengan lebih hati-hati.';
 s[7]='Para anggota-anggota akan '+c.next+'.';
 const ed=editContext18(c);s.push('Pada hari '+ed.day.toLowerCase()+', catatan itu akan di '+ed.verb+' di '+ed.place+'.');
 return passage18(s);
}
function editContext18(c){return {day:DAY18[(c.ci+c.v)%DAY18.length],verb:VERB18[(c.ci*3+c.v)%VERB18.length],place:PLACE18[(c.ci+c.v*3)%PLACE18.length],spell:SPELL18[(c.ci*7+c.v)%SPELL18.length]}}
function makePBM18(c,k,p){
 const {team,goal,A,B,metric,caveat,next,title,claim,wrong,evidence,limit,mark,frame}=c;
 const subj=lower18(team), subject=upper18(team), ed=editContext18(c);
 const Q=(t,l,stem,o,rule,steps)=>question18('PBM',t,l,p,stem,o,rule,steps);
 switch(k){
 case 0:return Q('Kalimat inti','Sedang','Inti kalimat (6) adalah …',[r18(subject+' memeriksa '+caveat+'.','Subjek '+subj+', predikat memeriksa, dan objek '+caveat+' dipertahankan; keterangan waktu dihilangkan.'),r18('Pertemuan berikutnya memeriksa '+caveat+'.','Keterangan waktu keliru dijadikan subjek.'),r18(subject+' memeriksa.','Objek verba transitif hilang dalam konteks kalimat ini.'),r18(upper18(caveat)+' memeriksa '+subj+'.','Pelaku dan objek tertukar.'),r18(subject+' menetapkan '+caveat+'.','Predikat memeriksa berubah menjadi menetapkan.')]);
 case 1:return Q('Kalimat efektif','Sulit','Perbaikan paling efektif untuk kalimat “'+subject+' melakukan pemeriksaan terhadap '+caveat+' untuk dapat mengetahui kondisi yang ada.” ialah …',[r18(subject+' memeriksa '+caveat+' untuk mengetahui kondisinya.','Verba memeriksa menggantikan konstruksi nominal melakukan pemeriksaan, dan frasa untuk dapat dipersingkat tanpa mengubah tujuan.'),r18(subject+' untuk mengetahui kondisi memeriksa terhadap '+caveat+'.','Memeriksa tidak memerlukan terhadap sebelum objek langsung.'),r18('Pemeriksaan '+caveat+' dilakukan untuk mengetahui oleh '+subj+'.','Frasa mengetahui oleh tidak memiliki objek yang jelas.'),r18(subject+' mengetahui kondisi tanpa pemeriksaan.','Makna tindakan pemeriksaan hilang.'),r18('Kondisi '+caveat+' memeriksa '+subj+'.','Subjek dan objek menjadi tidak logis.')]);
 case 2:return Q('Kalimat mubazir','Mudah','Kata yang dapat dihapus dari kalimat (8) tanpa menghilangkan maksudnya ialah …',[r18('para','Anggota-anggota sudah menunjukkan jumlah jamak; para tidak diperlukan.'),r18('anggota-anggota','Kata yang mengisi subjek setelah penanda jamak hilang.'),r18('akan','Mengubah penanda rencana menjadi pernyataan tanpa penanda waktu.'),r18(c.next.split(' ')[0],'Predikat yang menyatakan tindakan hilang.'),r18(c.next.split(' ').slice(1).join(' '),'Objek atau pelengkap tindakan hilang.')]);
 case 3:return Q('Penggabungan kalimat','Sulit','Penggabungan kalimat (5) dan (6) yang mempertahankan hubungan informasi adalah …',[r18('Karena '+caveat+' dan '+limit+' belum diperiksa lebih lanjut, '+subj+' akan memeriksa '+caveat+' pada pertemuan berikutnya.','Klausa alasan mendahului induk kalimat; tujuan pemeriksaan dan waktunya tetap.'),r18('Meskipun '+caveat+' telah diperiksa, '+subj+' akan mengulang pertemuan.','Mengubah keadaan belum diperiksa menjadi sudah dan menghilangkan objek tindakan.'),r18(subject+' memeriksa '+caveat+' sehingga kedua faktor tidak perlu ditelaah.','Menambah kesimpulan yang tidak didukung teks.'),r18('Pertemuan berikutnya dibatalkan karena '+caveat+' belum diperiksa.','Menambahkan pembatalan yang tidak terdapat dalam teks.'),r18(subject+' memeriksa '+caveat+' sebelum pengamatan dilakukan.','Mengubah urutan waktu pemeriksaan.')]);
 case 4:return Q('Penempatan kalimat','Sulit','Kalimat “Informasi mengenai faktor-faktor tersebut perlu dikumpulkan agar penilaian terhadap '+caveat+' lebih terarah.” paling tepat ditempatkan setelah kalimat …',[r18('(5)','Informasi tersebut mengacu pada faktor yang belum diperiksa pada (5), lalu dijabarkan melalui tindakan pada (6).'),r18('(1)','Faktor itu belum diperkenalkan.'),r18('(2)','Kalimat (2) masih menguraikan cara pengamatan, bukan kekurangannya.'),r18('(3)','Uraian data kedua kelompok belum selesai.'),r18('(9)','Letak ini memisahkan rujukan dari faktor dan tindak lanjut yang dibicarakan pada (5)–(6).')]);
 case 5:return Q('Kepaduan paragraf','Sedang','Fungsi kalimat (5) dalam menjaga kepaduan bacaan adalah …',[r18('mengalihkan pembahasan dari temuan ke batas penilaiannya','Konjungsi namun mengaitkan data sebelumnya dengan faktor yang belum diperiksa.'),r18('memperkenalkan tujuan baru yang tidak berkaitan','Keterbatasan masih berkaitan dengan tujuan awal.'),r18('menyatakan hasil yang sama persis','Kalimat (5) menambah batas, bukan mengulang data.'),r18('membuktikan bahwa semua metode gagal','Tidak ada klaim kegagalan semua metode.'),r18('menutup bacaan tanpa tindak lanjut','Kalimat berikutnya menguraikan tindakan.')]);
 case 6:{
  const terms=['menelusuri','menelaah','memilah','menghimpun','mencermati'];
  // Use a non-overlapping task meaning for the synonym-near choices; menelaah/mencermati are separated by target action.
  const target=frame===4?'menyajikan':mark,meaning=['mengikuti jejak informasi dari catatan ke catatan','mempelajari isi secara mendalam untuk menilainya','memisahkan catatan menurut kelompok','mengumpulkan catatan dari beberapa sumber','menampilkan informasi kepada pembaca'][frame];
  const alt=['menelusuri','menelaah','memilah','menghimpun','menyajikan'].filter(w=>w!==target);
  const defs={'menelusuri':'mengikuti jejak','menelaah':'mempelajari secara mendalam','memilah':'memisahkan menurut kategori','menghimpun':'mengumpulkan','menyajikan':'menampilkan informasi'};
  return Q('Ketepatan diksi','Sedang','Tim bermaksud '+meaning+' mengenai '+caveat+'. Kata kerja yang paling tepat untuk menyatakan tindakan itu adalah …',[r18(target,target+' berarti '+defs[target]+', sesuai tujuan yang disebutkan.'),...alt.map(w=>r18(w,w+' berarti '+defs[w]+', bukan tindakan yang secara khusus diminta.'))],'KBBI dan ketepatan makna');
 }
 case 7:return Q('Penulisan kata serapan','Mudah','Dalam draf catatan '+lower18(team)+', terdapat bentuk “'+ed.spell[1]+'”. Bentuk bakunya ialah …',ed.spell.map((word,i)=>r18(word,i===0?'Bentuk baku yang tercatat adalah '+word+'.':'Bentuk '+word+' tidak sesuai ejaan baku '+ed.spell[0]+'.')),'KBBI dan EYD V — Kata serapan');
 case 8:return Q('Konjungsi dan tanda baca','Sedang','Perbaikan tanda baca pada kalimat (5) adalah …',[r18('Namun, '+caveat+' dan '+limit+' belum diperiksa lebih lanjut.','Namun merupakan konjungsi antarkalimat dan diikuti koma.'),r18('Namun '+caveat+', dan '+limit+' belum diperiksa lebih lanjut.','Koma sebelum dan pada dua unsur setara tidak diperlukan; koma sesudah namun masih hilang.'),r18('Namun; '+caveat+' dan '+limit+' belum diperiksa lebih lanjut.','Titik koma bukan tanda yang tepat setelah konjungsi antarkalimat.'),r18('Namun '+caveat+' dan '+limit+', belum diperiksa lebih lanjut.','Koma memisahkan subjek majemuk dari predikat.'),r18('Namun, '+caveat+' dan '+limit+', belum diperiksa lebih lanjut.','Koma kedua tidak tepat karena memisahkan subjek dan predikat.')],'EYD V — Tanda koma');
 case 9:{
  const line=(day,word,place)=>'Pada hari '+day+', catatan itu akan '+word+' '+place+'.',d=ed.day,z=d.toLowerCase(),v=ed.verb,p1='di '+ed.place,p2='di'+ed.place;
  return Q('Penyuntingan EYD V','Sulit','Penyuntingan seluruh kesalahan ejaan dalam kalimat (9) yang tepat adalah …',[r18(line(d,'di'+v,p1),'Nama hari berhuruf kapital, imbuhan di- dirangkai dengan verba, dan kata depan di dipisahkan dari tempat.'),r18(line(z,'di'+v,p1),'Nama hari perlu huruf kapital.'),r18(line(d,'di '+v,p1),'Imbuhan di- seharusnya dirangkai.'),r18(line(d,'di'+v,p2),'Kata depan di seharusnya dipisahkan.'),r18(line(z,'di '+v,p2),'Ketiga kesalahan belum diperbaiki.')],'EYD V — Huruf kapital, kata berimbuhan, kata depan');
 }
 case 10:return Q('Judul bacaan','Sedang','Judul yang paling tepat bagi bacaan tersebut adalah …',[r18(title+' dan Evaluasi Cara Pelaksanaannya','Judul meliputi tujuan, perbandingan, keterbatasan, serta tindak lanjut pada keseluruhan bacaan.'),r18('Sejarah '+subject,'Bacaan tidak menguraikan sejarah tim.'),r18('Dampak '+caveat+' yang Telah Terbukti','Faktor tersebut belum diperiksa.'),r18('Keunggulan Mutlak '+upper18(A),'Tidak ada bukti keunggulan mutlak.'),r18('Pembuatan '+upper18(B)+' dari Awal','Teks bukan petunjuk pembuatan alat atau metode.')]);
 case 11:{
  const z=ed.day.toLowerCase();
  return Q('Penulisan huruf','Mudah','Kata pada kalimat (9) yang harus diawali huruf kapital, selain kata pada awal kalimat, adalah …',[r18(z,'Nama hari '+ed.day+' harus diawali huruf kapital.'),r18('catatan','Kata benda umum, bukan nama diri.'),r18('hari','Kata hari bukan nama hari tertentu.'),r18(ed.place.split(' ')[0],'Bagian keterangan tempat umum, bukan nama diri.'),r18('akan','Penanda waktu atau aspek, bukan nama diri.')],'EYD V — Huruf kapital');
 }
 case 12:{
  const v=ed.verb,p1='di '+ed.place,p2='di'+ed.place;
  return Q('Penulisan kata depan','Mudah','Penulisan di yang benar berdasarkan kalimat (9) terdapat pada …',[r18('di'+v+' '+p1,'Di- pada verba pasif dirangkai; di yang menyatakan tempat dipisah.'),r18('di '+v+' '+p1,'Imbuhan di- dipisahkan secara keliru.'),r18('di'+v+' '+p2,'Kata depan di dirangkai secara keliru.'),r18('di '+v+' '+p2,'Imbuhan dan kata depan sama-sama salah.'),r18('di-'+v+' '+p1,'Imbuhan di- tidak memakai tanda hubung pada kata ini.')],'EYD V — Kata depan dan imbuhan');
 }
 case 13:{
  const lines=[subject+' hendak '+goal+'.','Untuk mencapai tujuan tersebut, tim membandingkan '+A+' dan '+B+'.','Hasil perbandingan kemudian dicatat.','Namun, hasil itu belum cukup karena '+caveat+' belum diperiksa.','Oleh sebab itu, tim akan '+next+'.'];
  const perms=[[2,0,4,1,3],[3,1,0,4,2],[4,2,1,3,0],[1,4,3,0,2],[0,3,2,4,1]],perm=perms[(c.ci+c.v)%perms.length],correct=[0,1,2,3,4].map(i=>perm.indexOf(i)+1);
  const variants=[[...correct],[correct[1],correct[0],...correct.slice(2)],[correct[0],correct[2],correct[1],...correct.slice(3)],[...correct.slice(0,3),correct[4],correct[3]],[correct[3],correct[0],correct[1],correct[2],correct[4]]];
  return Q('Pengurutan kalimat','Sulit','Susun kutipan berikut menjadi paragraf padu. '+perm.map((i,z)=>'['+(z+1)+'] '+lines[i]).join(' '),variants.map((a,i)=>r18(a.join('–'),['Tujuan terlebih dahulu, metode merujuk pada tujuan, pencatatan hasil, batas hasil, kemudian tindak lanjut sebagai akibat.','Tujuan disebut setelah kalimat yang merujuk kepadanya.','Hasil muncul sebelum metode perbandingan diperkenalkan.','Tindak lanjut mendahului alasan yang dirujuk oleh oleh sebab itu.','Keterbatasan muncul sebelum tujuan dan temuan dijelaskan.'][i])));
 }
 case 14:return Q('Melengkapi paragraf','Sulit','Kalimat paling tepat mengisi bagian rumpang pada kalimat (7) adalah …',[r18('Catatan tambahan mengenai '+caveat+' dapat membantu tim menilai hasil dengan lebih hati-hati.','Menghubungkan pemeriksaan faktor pada (6) dengan tindakan lanjutan pada (8).'),r18('Dengan demikian, '+A+' pasti unggul pada semua kondisi.','Klaim mutlak tidak didukung pengamatan.'),r18('Karena itu, '+caveat+' tidak penting untuk diperiksa.','Bertentangan dengan tindakan pada (6).'),r18('Tim telah menyelesaikan seluruh pemeriksaan dan tidak merencanakan kegiatan lain.','Kalimat (8) masih menyatakan rencana.'),r18('Perlengkapan ruangan dipilih berdasarkan warna dinding.','Tidak berkaitan dengan faktor yang diperiksa.')]);
 case 15:return Q('Pemvariasian kalimat','Sulit','Kalimat yang memiliki makna sama dengan kalimat (6) adalah …',[r18(upper18(caveat)+' akan diperiksa oleh '+subj+' pada pertemuan berikutnya.','Kalimat pasif mempertahankan objek, pelaku, dan keterangan waktu.'),r18(subject+' telah memeriksa '+caveat+' pada pertemuan sebelumnya.','Penanda waktu berubah.'),r18(upper18(caveat)+' akan memeriksa '+subj+' pada pertemuan berikutnya.','Pelaku dan objek tertukar.'),r18(subject+' akan meniadakan '+caveat+' pada pertemuan berikutnya.','Tindakan memeriksa berubah menjadi meniadakan.'),r18('Pertemuan berikutnya akan diperiksa oleh '+subj+'.','Keterangan waktu menjadi objek pemeriksaan.')]);
 }
}
function lexical18(ci,i,form){
 const [category,members]=LEX18[ci], word=members[i],second=members[(i+1)%5],third=members[(i+2)%5],other=LEX18[(ci+11+i)%LEX18.length],outs=[1,2,3,4].map(k=>LEX18[(ci+5*k+1)%LEX18.length]);
 const p='Sebuah daftar istilah mengelompokkan benda atau konsep berdasarkan hubungan maknanya. Perhatikan kata '+word+' dan '+second+'.';
 const Q=(t,l,q,o)=>question18('PPU',t,l,p,q,o,'KBBI dan hubungan makna');
 if(form===0)return Q('Hiponim dan hipernim','Mudah','Istilah yang mencakup kedua kata tersebut secara tepat ialah …',[r18(category,word+' dan '+second+' merupakan anggota kelas '+category+'.'),...outs.map(([cat])=>r18(cat,'Kelas '+cat+' tidak mencakup kedua kata yang ditanyakan.'))]);
 if(form===1)return Q('Hubungan antarkata','Sedang','Kata yang bukan anggota kelas makna yang sama dengan '+word+' adalah …',[r18(other[1][i],other[1][i]+' termasuk '+other[0]+', bukan '+category+'.'),...members.filter(x=>x!==word).map(x=>r18(x,x+' dan '+word+' termasuk '+category+'.'))]);
 if(i===0){
  const [pair,meaning,...alternatives]=COLLOCATION18[ci%COLLOCATION18.length];
  return Q('Kelompok kata berpasangan','Sedang','Dalam laporan pengelompokan '+category+', istilah tetap untuk “'+meaning+'” adalah …',[r18(pair,pair+' merupakan istilah yang sesuai dengan makna tersebut.'),...alternatives.map(o=>r18(o,'Susunan '+o+' bukan padanan tetap yang baku untuk makna tersebut.'))]);
 }
 return Q('Analogi kata','Sulit','Hubungan “'+category+' : '+word+'” setara dengan pasangan …',[r18(other[0]+' : '+other[1][(i+2)%5],'Hubungan keduanya bersifat kelas umum ke anggota.'),r18(other[1][i]+' : '+other[0],'Urutannya terbalik, anggota ke kelas.'),r18(other[1][i]+' : '+other[1][(i+1)%5],'Keduanya anggota satu kelas; bukan kelas ke anggota.'),r18(category+' : '+other[1][i],'Anggota berasal dari kelas berbeda.'),r18(second+' : '+third,'Kedua kata merupakan sesama anggota '+category+'.')]);
}
function hypo18(ci,i){
 const c=CASES18[ci],A='petugas',B='relawan',X=c[3],Y=c[4],V='mencatat',W='memeriksa',form=Math.floor(i/2),flip=i%2;
 // New language: every case chooses a consistent word-order and marker set, every target is a novel combination.
 const roots=['na','ki','vo','te','ru','mi','fa','se','lo','pa'],suffix=['zu','ka','ri','mo','de','fi','ga','si','nu','be'];
 const words=Array.from({length:6},(_,k)=>roots[(ci+k*3)%10]+suffix[(Math.floor(ci/10)+k)%10]);
 const [a,b,x,y,v,w]=words, plural=['-li','-mu','-sa','-ne'][ci%4], passive=['-ra','-ti','-so','-ku'][(ci+1)%4],negative=['no','ve','da','su'][(ci+2)%4],question=['-ke','-pu','-re','-vo'][(ci+3)%4];
 const order=ci%3;
 const enc=(aa,oo,vv,mode='active')=>{
  if(mode==='passive')return order===0?[oo,vv+passive,aa].join(' '):order===1?[oo,aa,vv+passive].join(' '):[vv+passive,oo,aa].join(' ');
  const seq=order===0?[aa,vv,oo]:order===1?[aa,oo,vv]:[vv,aa,oo];
  return seq.join(' ');
 };
 let actor=flip?A:B,obj=flip?Y:X,verb=W,ac=flip?a:b,ob=flip?y:x,ve=w,other=v;
 let lines=[A+' '+V+' '+X+' = '+enc(a,x,v),B+' '+V+' '+X+' = '+enc(b,x,v),A+' '+W+' '+X+' = '+enc(a,x,w),A+' '+V+' '+Y+' = '+enc(a,y,v)],stem,correct,wrong,level,rule;
 if(form===0){
  stem='Bagaimana menyatakan “'+actor+' '+verb+' '+obj+'”?';correct=enc(ac,ob,ve);rule='Pola dasar ditentukan dengan membandingkan perubahan satu pelaku, objek, dan verba.';level='Mudah';
  wrong=[[enc(flip?b:a,ob,ve),'Kode pelaku keliru.'],[enc(ac,flip?x:y,ve),'Kode objek keliru.'],[enc(ac,ob,other),'Kode verba keliru.'],[correct.split(' ').reverse().join(' '),'Urutan kata tidak mengikuti contoh.']];
 }else if(form===1){
  lines.push(A+' '+V+' banyak '+X+' = '+enc(a,x+plural,v));
  stem='Bagaimana menyatakan “'+actor+' '+verb+' banyak '+obj+'”?';correct=enc(ac,ob+plural,ve);rule='Penanda jamak '+plural+' melekat pada kode objek, dengan susunan kata mengikuti contoh.';level='Sedang';
  wrong=[[enc(ac,ob,ve),'Objek masih tunggal.'],[enc(ac+plural,ob,ve),'Penanda jamak salah dilekatkan pada pelaku.'],[enc(ac,ob+plural,other),'Tindakan tidak sama.'],[enc(ac,(flip?x:y)+plural,ve),'Objek yang dijamakkan keliru.']];
 }else if(form===2){
  lines.push('Bentuk pasif contoh pertama = '+enc(a,x,v,'passive'),'Bentuk pasif contoh kedua = '+enc(b,x,v,'passive'));
  stem='Bagaimana bentuk pasif dari “'+actor+' '+verb+' '+obj+'”?';correct=enc(ac,ob,ve,'passive');rule='Bentuk pasif menggunakan '+passive+' pada verba dan menunjukkan perubahan susunan pelaku/objek seperti contoh.';level='Sulit';
  wrong=[[enc(ac,ob,ve),'Masih berupa konstruksi aktif.'],[enc(ac,ob,other,'passive'),'Verba yang dipasifkan salah.'],[enc(flip?b:a,ob,ve,'passive'),'Kode pelaku berubah.'],[enc(ac,flip?x:y,ve,'passive'),'Kode objek berubah.']];
 }else if(form===3){
  lines.push(A+' tidak '+V+' '+X+' = '+negative+' '+enc(a,x,v));
  stem='Bagaimana menyatakan “'+actor+' tidak '+verb+' '+obj+'”?';correct=negative+' '+enc(ac,ob,ve);rule='Penanda negasi '+negative+' diletakkan sebelum seluruh susunan aktif.';level='Sedang';
  wrong=[[enc(ac,ob,ve),'Penanda negasi hilang.'],[enc(ac,ob,ve)+' '+negative,'Penanda negasi berada di akhir, tidak mengikuti pola.'],[negative+' '+enc(ac,ob,other),'Verba salah.'],[negative+' '+enc(flip?b:a,ob,ve),'Pelaku salah.']];
 }else{
  lines.push(A+' '+V+' banyak '+X+' = '+enc(a,x+plural,v),'Bentuk pertanyaan dari contoh pertama = '+enc(a,x,v)+question);
  stem='Bagaimana menyatakan “Apakah '+actor+' '+verb+' banyak '+obj+'?”';correct=enc(ac,ob+plural,ve)+question;rule='Gabungkan penanda jamak '+plural+' pada objek dengan penanda pertanyaan '+question+' di akhir tuturan.';level='Sulit';
  wrong=[[enc(ac,ob,ve)+question,'Penanda pertanyaan benar, tetapi objek masih tunggal.'],[enc(ac,ob+plural,ve),'Penanda pertanyaan hilang.'],[enc(ac+plural,ob,ve)+question,'Penanda jamak salah sasaran.'],[enc(ac,ob+plural,other)+question,'Tindakan salah.']];
 }
 return question18('PPU','Bahasa hipotetis',level,lines.join('\n'),stem,[r18(correct,rule+' Pemetaan unsur: '+actor+' = '+ac+', '+obj+' = '+ob+', '+verb+' = '+ve+'.'),...wrong],'Pola bahasa hipotetis',['Temukan kode unsur dengan membandingkan contoh yang berbeda satu unsur.',rule,'Substitusikan '+ac+', '+ob+', dan '+ve+' pada pola yang ditemukan.']);
}
const LEGACY_COUNT18=bank.length;
const LEGACY_SIG18=new Set(bank.map(signature)); // used only by validation, cleared after rebuild
const newBank18=[],unique18=new Set();
function addNew18(q,meta){
 const sig=signature(q);if(unique18.has(sig))throw Error('Duplikat katalog baru: '+q.t+' '+q.q);if(LEGACY_SIG18.has(sig))throw Error('Soal lama tersisa di katalog');
 unique18.add(sig);q.id=newBank18.length+1;q.code16='B18-'+q.id;q.bankVersion=18;q.pattern18=meta;newBank18.push(q);return q;
}
const chooseCycle18=(arr,n,offset)=>Array.from({length:n},(_,i)=>arr[(offset+i)%arr.length]);
const ppuEasy18=[0,5],ppuMed18=[1,2,4,9,10,14],ppuHard18=[3,6,7,8,11,12,13];
const pbmEasy18=[2,7,11,12],pbmMed18=[0,5,6,8,10],pbmHard18=[1,3,4,9,13,14,15];
// Build 800 PPU reading sets (4,000 items), 600 lexical tasks and 400 artificial-language tasks.
for(const key of ['PPU','PBM'])packIndex8[key].length=0;
for(let ci=0;ci<CASES18.length;ci++)for(let x=0;x<10;x++){
 const v=x%5+5*((Math.floor(x/5)+ci)%4),c=makeScenario18(ci,v),p=passage18(c.s),i=ci*10+x;
 const forms=[...chooseCycle18(ppuEasy18,1,i),...chooseCycle18(ppuMed18,2,i*2+ci),...chooseCycle18(ppuHard18,2,i*2+v)];
 const pack=forms.map(k=>addNew18({...makePPU18(c,k,p),group:'PPU-b18c'+ci+'-'+v,theme:c.theme},'PPU-bacaan-'+k));
 packIndex8.PPU.push(pack);
}
for(let ci=0;ci<LEX18.length;ci++)for(let i=0;i<5;i++)for(let f=0;f<3;f++)addNew18(lexical18(ci,i,f),'PPU-relasi-'+(f===2&&i===0?'kolokasi':f));
for(let ci=0;ci<CASES18.length;ci++)for(let j=0;j<5;j++){const i=j*2+ci%2;addNew18(hypo18(ci,i),'PPU-hipotetis-'+Math.floor(i/2));}
for(let ci=0;ci<CASES18.length;ci++)for(let x=0;x<(ci<40?13:12);x++){
 const v=(x+ci*5)%25,c=makeScenario18(ci,v),i=ci*13+x,forms=[...chooseCycle18(pbmEasy18,i%2?2:1,i),...chooseCycle18(pbmMed18,i%2?1:2,i+ci),...chooseCycle18(pbmHard18,2,i*2+v)];
 const p=draftPBM18(c,forms.includes(14));
 const pack=forms.map(k=>addNew18({...makePBM18(c,k,p),group:'PBM-b18c'+ci+'-'+v,theme:c.theme},'PBM-bacaan-'+k));
 packIndex8.PBM.push(pack);
}
if(newBank18.length!==10000)throw Error('Katalog v18 tidak lengkap: '+newBank18.length);
bank.length=0;bank.push(...newBank18);LEGACY_SIG18.clear();seen8.clear();bankIndex.clear();
for(const q of bank)for(const t of ['*',q.t]){const k=q.s+'|'+q.level+'|'+t;const list=bankIndex.get(k)||[];list.push(q);bankIndex.set(k,list)}
for(const s of ['PPU','PBM'])for(const l of LEVELS)levelTopicMap[s][l]=[...new Set(bank.filter(q=>q.s===s&&q.level===l).map(q=>q.t))];
curriculumTopics.PPU.push('Bahasa hipotetis','Pola kalimat');
// Filtered and generated practice now use v18 exclusively, not v8 questions.
tierCandidate=function(s,l,t=null){const pool=massPool(s,l,t);if(!pool.length)throw Error('Topik tidak tersedia');return shuffleQuestion(pick(pool))};
