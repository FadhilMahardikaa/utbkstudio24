/* v19: contextual option revisions, conservative difficulty rubric, item-level checks.
   All generated scenario data are illustrative. No claim of independent expert review. */
const fp19=q=>q.q.toLowerCase()+'|'+q.o.map(x=>x.toLowerCase()).sort().join('|');
const cue19=q=>q.o[q.a].length>1.7*q.o.filter((_,i)=>i!==q.a).reduce((a,x)=>a+x.length,0)/4;
const stats19=qs=>({total:qs.length,distinct:new Set(qs.map(fp19)).size,cue:qs.filter(cue19).length});
const baseline19=stats19(bank);
const oldPPU19=makePPU18,oldPBM19=makePBM18;
const pair19=(s,r)=>[s,r];
const question19=(sub,t,l,p,stem,options,rule,steps)=>({...question18(sub,t,l,p,stem,options,rule,steps),bankVersion:19});
function comparison19(c){
 const {A,B,frame,datum:d}=c;
 if(frame===4){
  const sign=(a,b)=>Math.sign(a-b),a=sign(d.x,d.y),b=sign(d.a2,d.b2);
  return a===b?(a===0?'Kedua metode setara pada kedua periode.':upper18(a>0?A:B)+' unggul pada kedua periode.'):'Urutan hasil kedua metode tidak konsisten pada dua periode.';
 }
 const x=frame===1?d.endA-d.startA:frame===2?20-d.missA:d.x, y=frame===1?d.endB-d.startB:frame===2?20-d.missB:d.y;
 if(frame===1)return x===y?'Kedua metode mengalami pertambahan hasil yang sama.':upper18(x>y?A:B)+' mengalami pertambahan hasil yang lebih besar.';
 if(frame===3)return x===y?'Kedua cara memperoleh jumlah pilihan peserta yang sama.':upper18(x>y?A:B)+' lebih banyak dipilih peserta daripada '+(x>y?B:A)+'.';
 return upper18(compare18(x,y,A,B,c.metric))+'.';
}
makePPU18=function(c,k,p){
 const {A,B,team,goal,metric,caveat,limit,mark,idiom,idiomMeaning,frame,datum:d}=c;
 const Q=(t,l,stem,o,rule='Analisis konteks',steps)=>question19('PPU',t,l,p,stem,o,rule,steps);
 const R=pair19;
 switch(k){
 case 0:{
 const meaning=[['mengikuti jejak informasi','menginventarisasi sumber informasi','memeriksa kesesuaian informasi','mengelompokkan informasi','menyusun ringkasan informasi'],['mempelajari secara cermat','mencatat secara sistematis','mengelompokkan berdasarkan ciri','menyampaikan secara ringkas','mengikuti jejak sumber'],['memisahkan menurut kategori','menghimpun menjadi satu','menafsirkan isi catatan','meringkas bagian penting','menelusuri asal catatan'],['mengumpulkan berbagai informasi','menyeleksi informasi menurut kriteria','menafsirkan informasi yang telah ada','menyusun urutan informasi','memeriksa ketepatan setiap catatan'],['memperhatikan dengan saksama','merekam secara sistematis','mengumpulkan dari banyak sumber','menyusun berdasarkan kategori','menyampaikan dengan ringkas']][frame];
 return Q('Makna kontekstual','Mudah','Dalam penelaahan mengenai '+goal+', tindakan “'+mark+'” pada (7) bermakna …',meaning.map((x,i)=>R(x,i===0?'Kata '+mark+' dalam (7) berarti '+x+'; objeknya hasil kegiatan, bukan perintah mengubahnya.':'“'+x+'” merupakan tindakan yang mungkin dilakukan terhadap data, tetapi bukan makna khusus '+mark+' dalam (7).')),'KBBI dan konteks');
 }
 case 1:return Q('Makna kias','Sedang','Apa fungsi metaforis “'+idiom+'” bagi proses '+goal+'?',[
 R(idiomMeaning,'Kalimat (7) menjadikan hasil awal sebagai '+idiomMeaning+'; (5)–(6) menunjukkan penilaian belum selesai.'),
 R('tolok ukur akhir untuk menilai kedua cara','Tolok ukur akhir mengandaikan evaluasi selesai, padahal faktor '+caveat+' belum dinilai.'),
 R('petunjuk untuk memilih cara yang disukai','Penulis berbicara tentang memahami hasil, bukan keputusan memilih berdasarkan kesukaan.'),
 R('rangkuman atas seluruh proses pemeriksaan','Pemeriksaan '+caveat+' belum terlaksana.'),
 R('alasan untuk mengganti cara pengamatan','Tidak ada usulan penggantian '+A+' atau '+B+'.')],'KBBI dan konteks');
 case 2:return Q('Hubungan antarkalimat','Sedang','Setelah membandingkan '+A+' dan '+B+', penulis menyebut '+caveat+' pada (5). Hubungan kedua bagian itu adalah …',[
 R('pemaparan hasil diikuti pembatasan tafsir','Namun menunjukkan kontras antara temuan dan batas penafsiran.'),
 R('pemaparan hasil diikuti pembuktian sebab','Faktor '+caveat+' belum diuji, bukan sebab terbukti.'),
 R('pemaparan metode diikuti rincian prosedur','Kalimat (3)–(4) berisi hasil, bukan langkah prosedur.'),
 R('pemaparan hasil diikuti penegasan keunggulan','Kalimat (5) justru membatasi simpulan.'),
 R('pemaparan masalah diikuti penyelesaian','Kalimat (5) mengungkap kekurangan informasi, bukan penyelesaian.')]);
 case 3:{
 const correct=comparison19(c);
 // Each option interprets the same evidence but with a different scope or metric.
 const alt=[upper18(c.wrong)+', dengan memperhatikan batas pengamatan.','Perbedaan '+A+' dan '+B+' terutama dijelaskan oleh '+caveat+'.','Data '+A+' dan '+B+' sudah cukup untuk menetapkan metode terbaik bagi kegiatan berikutnya.','Perbandingan '+A+' dan '+B+' belum memberi informasi apa pun mengenai hasil yang dicatat.'];
 return Q('Simpulan bacaan',frame===0||frame===3?'Sedang':'Sulit','Simpulan paling defensibel mengenai '+A+' dan '+B+' berdasarkan (3)–(5) ialah …',[R(correct,c.evidence+' Temuan hanya berlaku pada ukuran dan kondisi yang dijelaskan, bukan semua kondisi.'),...alt.map((x,i)=>R(x,[c.evidence+' Arah perbandingan tidak sesuai.','Faktor '+caveat+' belum diperiksa sehingga tidak dapat ditetapkan sebagai penjelasan utama.','Ukuran pengamatan dan faktor yang belum diperiksa tidak cukup untuk menetapkan metode terbaik secara umum.','Data tetap memberikan informasi terukur, walau ada keterbatasan.'][i]))],'Analisis bukti bacaan',['Identifikasi satuan dan objek yang dibandingkan.',c.evidence,'Bedakan hasil teramati dari penjelasan sebab atau keputusan umum.']);
 }
 case 4:return Q('Gagasan utama','Sedang','Pernyataan yang mencakup keseluruhan penalaran bacaan tentang '+goal+' adalah …',[
 R('Perbandingan '+A+' dan '+B+' perlu diikuti penilaian atas keterbatasannya.','(1)–(4) berisi tujuan dan hasil; (5)–(8) menjelaskan batas dan tindak lanjut.'),
 R('Cara memeriksa '+caveat+' menentukan hasil perbandingan kedua metode.','Pemeriksaan tersebut baru direncanakan, bukan menentukan hasil yang telah dicatat.'),
 R('Perbedaan '+metric+' menjadi satu-satunya fokus kegiatan.','Pembahasan meliputi batas, rencana, dan penggunaan hasil, bukan angka saja.'),
 R('Pemilihan '+A+' atau '+B+' bergantung pada keputusan peserta.','Tidak ada keputusan memilih metode dalam penutup.'),
 R('Pencatatan '+metric+' merupakan prosedur yang dijelaskan tahap demi tahap.','Teks bukan panduan prosedural yang rinci.')]);
 case 5:return Q('Kata rujukan','Mudah','Frasa “Pertimbangan tersebut” pada (8) mencakup gagasan …',[
 R('menilai hasil '+goal+' dengan memperhitungkan batas dan tindak lanjut','Rujukan merangkum (5)–(7), bukan satu angka atau satu cara.'),
 R('membandingkan jumlah hasil '+A+' dan '+B+' pada (3)–(4)','Ini bagian bukti awal, bukan pertimbangan kehati-hatian pada (5)–(7).'),
 R('memeriksa hanya '+caveat+' tanpa mempertimbangkan temuan awal','Kalimat (7) tetap menggunakan temuan sebagai dasar.'),
 R('menetapkan sasaran '+goal+' sebelum kegiatan','Sasaran pada (1) terlalu jauh dan bukan gagasan yang dirujuk.'),
 R('memastikan '+limit+' telah diketahui secara lengkap','Kalimat (5) menyatakan hal itu belum diperiksa.')]);
 case 6:return Q('Makna tersirat','Sulit','Jika '+caveat+' ternyata berbeda pada kondisi '+A+' dan '+B+', bagaimana implikasinya terhadap tafsir hasil?',[
 R('Perbedaan hasil perlu dinilai bersama perbedaan kondisi tersebut.','(5) menyatakan faktor belum diperiksa. Perbedaan dapat menjadi penjelasan alternatif, belum merupakan bukti sebab.'),
 R('Perbedaan kondisi cukup untuk menetapkan penyebab hasil yang teramati.','Hubungan sebab memerlukan bukti pengaruh, bukan sekadar perbedaan kondisi.'),
 R('Hasil awal dapat langsung dikoreksi dengan menyamakan kedua angka.','Tidak ada model yang menunjukkan besarnya pengaruh faktor itu.'),
 R('Perbandingan hasil tetap dapat digeneralisasikan karena sudah tercatat.','Pencatatan hasil tidak menghilangkan pengaruh kondisi yang berbeda.'),
 R('Penilaian cukup dialihkan dari hasil ke '+caveat+' saja.','Faktor tersebut harus dipertimbangkan bersama hasil, bukan menggantikannya.')],'Analisis batas inferensi');
 case 7:return Q('Evaluasi informasi','Sulit','Untuk menilai apakah '+caveat+' memengaruhi perbandingan '+A+' dan '+B+', informasi tambahan yang paling diagnostik adalah …',[
 R('hasil kedua metode pada kondisi '+caveat+' yang sebanding','Pengendalian atau pencatatan kondisi memungkinkan menilai perbandingan tanpa mencampurkan faktor yang dipertanyakan.'),
 R('jumlah hasil gabungan kedua metode ketika '+caveat+' tidak dicatat','Agregasi tanpa faktor tidak menunjukkan apakah faktor memengaruhi hasil.'),
 R('penilaian peserta mengenai kemudahan '+A+' dan '+B,'Preferensi tidak mengukur hubungan kondisi dan hasil.'),
 R('riwayat pemakaian '+A+' dan '+B+' sebelum pengamatan','Riwayat mungkin berguna tetapi tidak secara langsung membandingkan hasil pada kondisi faktor itu.'),
 R('rata-rata '+metric+' dari seluruh kondisi tanpa pemisahan metode','Rata-rata gabungan menyembunyikan perbedaan yang ingin diperiksa.')]);
 case 8:return Q('Asumsi bacaan','Sulit','Rencana memeriksa '+caveat+' pada (6) bertumpu pada asumsi bahwa …',[
 R('informasi tentang faktor itu relevan untuk menafsirkan hasil kedua metode','Jika informasi tidak relevan, pemeriksaan tersebut tidak membantu menjawab batas pada (5).'),
 R('faktor itu sudah diketahui sebagai penyebab utama perbedaan hasil','Belum ada bukti sebab utama; justru akan diperiksa.'),
 R('perubahan faktor itu akan membuat hasil kedua metode setara','Tidak ada jaminan arah atau besarnya pengaruh.'),
 R('informasi tentang '+limit+' telah mencukupi','Kalimat (5) juga menyatakan hal itu belum diperiksa.'),
 R('pemeriksaan faktor itu akan menggantikan perbandingan awal','Temuan awal tetap berfungsi sebagai dasar pada (7).')]);
 case 12:return Q('Hubungan antarkalimat','Sedang','Dalam alur (5)–(7), apa fungsi rencana pemeriksaan '+caveat+'?',[
 R('menjembatani keterbatasan data dengan langkah penilaian lanjutan','(5) menyatakan kekurangan informasi, (6) merencanakan pemeriksaan, (7) memanfaatkan temuan.'),
 R('menjelaskan penyebab keterbatasan yang sudah teridentifikasi','Rencana bukan penjelasan sebab.'),
 R('merumuskan hasil baru setelah pemeriksaan selesai','Pemeriksaan masih berupa rencana.'),
 R('membatasi tujuan menjadi pemilihan '+A+' atau '+B,'Tidak ada pemilihan metode yang ditetapkan.'),
 R('memperkenalkan masalah yang tidak terkait dengan temuan','Faktor disebut sebagai keterbatasan hasil pada (5).')]);
 case 13:return Q('Makna tersirat','Sulit','Manakah perluasan klaim yang melampaui daya dukung bacaan tentang '+goal+'?',[
 R('Urutan hasil kedua cara dapat dijadikan patokan pada kondisi lain.','(5) menyatakan kondisi belum lengkap diketahui. Bahkan jika angka sama atau yang diukur hanya preferensi, generalisasi tidak dapat dibenarkan.'),
 R('Data yang diperoleh merupakan informasi dari pengamatan terbatas.','(2)–(5) menjelaskan objek, hasil, dan batas pengamatan.'),
 R('Penilaian lebih luas membutuhkan informasi '+caveat+'.','(5)–(6) secara eksplisit menyatakan kebutuhan tersebut.'),
 R('Temuan dapat dipakai untuk merencanakan pengamatan lanjutan.','(6)–(7) mendukung penggunaan hasil sebagai dasar.'),
 R('Perbandingan perlu dibaca sesuai ukuran yang dipakai dalam pengamatan.','Ukuran dijelaskan pada (2)–(4); klaim ini tidak melampaui bukti.')]);
 case 9:{
 const q=oldPPU19(c,k,p);q.q='Pola frasa “'+c.phrase+'” pada (7), dalam konteks '+goal+', sepadan dengan …';q.bankVersion=19;return q;
 }
 default:{const q=oldPPU19(c,k,p);q.bankVersion=19;if(k===11)q.level='Sedang';return q;}
 }
};
const oldDraft19=draftPBM18;
draftPBM18=function(c,gap){return oldDraft19(c,gap).replace(' memeriksa '+c.caveat+'.',' akan memeriksa '+c.caveat+'.')};
makePBM18=function(c,k,p){
 const {team,goal,A,B,caveat,limit,next,title}=c,subject=upper18(team),subj=lower18(team),ed=editContext18(c),R=pair19;
 const Q=(t,l,stem,o,rule='Analisis tata bahasa dan kepaduan',steps)=>question19('PBM',t,l,p,stem,o,rule,steps);
 switch(k){
 case 0:return Q('Kalimat inti','Mudah','Jika keterangan waktu pada (6) dihilangkan, inti kalimat yang masih mempertahankan makna rencana adalah …',[
 R(subject+' akan memeriksa '+caveat+'.','Subjek, predikat dengan penanda rencana, dan objek tetap; hanya keterangan waktu dilepas.'),
 R(subject+' telah memeriksa '+caveat+'.','Telah mengubah rencana menjadi tindakan selesai.'),
 R(upper18(caveat)+' akan memeriksa '+subj+'.','Subjek dan objek tertukar.'),
 R(subject+' akan memeriksa pertemuan berikutnya.','Keterangan waktu dijadikan objek.'),
 R(subject+' akan membahas hasil pemeriksaan.','Tindakan dan objek berubah.')]);
 case 1:return Q('Kalimat efektif','Sedang','Bentuk efektif yang tidak mengubah maksud kalimat “'+subject+' melakukan pemeriksaan terhadap '+caveat+' untuk dapat mengetahui kondisinya.” ialah …',[
 R(subject+' memeriksa '+caveat+' untuk mengetahui kondisinya.','Predikat memeriksa langsung mengambil objek. Tujuan tetap dan konstruksi nominal yang panjang dipadatkan.'),
 R(subject+' mengetahui kondisi '+caveat+' setelah memeriksanya.','Mengubah tujuan pemeriksaan menjadi hasil yang sudah diketahui.'),
 R(subject+' memeriksa kondisi '+caveat+' untuk memastikan hasilnya.','Tujuan mengetahui kondisi berubah menjadi memastikan hasil.'),
 R(subject+' melakukan pemeriksaan mengenai kondisi '+caveat+' untuk dapat mengetahuinya.','Masih mengulang konsep kondisi dan mengetahuinya serta mempertahankan konstruksi panjang.'),
 R(subject+' mengetahui '+caveat+' melalui pemeriksaan kondisi hasil.','Objek tindakan dan tujuan tidak sama dengan kalimat asal.')]);
 case 2:return Q('Kalimat mubazir','Mudah','Jika penanda jamak “para” pada kalimat (8) dipertahankan, penyuntingan yang tepat ialah …',[
 R('Para anggota akan '+next+'.','Para sudah menandai jamak sehingga reduplikasi anggota tidak diperlukan; aspek rencana tetap.'),
 R('Para anggota-anggota akan '+next+'.','Penanda jamak ganda tetap ada.'),
 R('Para anggota telah '+next+'.','Perbaikan jamak benar tetapi waktu berubah menjadi selesai.'),
 R('Para anggota yang akan '+next+'.','Yang mengubah kalimat menjadi frasa nominal tanpa predikat utama.'),
 R('Para akan '+next+'.','Nomina anggota sebagai inti subjek hilang.')]);
 case 3:return Q('Penggabungan kalimat','Sulit','Gabungkan (5) dan (6) tanpa mengubah waktu, fakta, atau menambah hubungan sebab yang belum dinyatakan.',[
 R(upper18(caveat)+' dan '+limit+' belum diperiksa lebih lanjut; pada pertemuan berikutnya, '+subj+' akan memeriksa '+caveat+'.','Titik koma menghubungkan dua klausa setara yang berkaitan erat; keadaan belum diperiksa dan rencana tetap.'),
 R(upper18(caveat)+' dan '+limit+' belum diperiksa lebih lanjut karena '+subj+' akan memeriksa '+caveat+' pada pertemuan berikutnya.','Karena menjadikan rencana sebagai penyebab keadaan sebelumnya.'),
 R('Meskipun '+caveat+' dan '+limit+' sudah diperiksa, '+subj+' akan memeriksa '+caveat+' pada pertemuan berikutnya.','Sudah bertentangan dengan belum.'),
 R(upper18(caveat)+' dan '+limit+' belum diperiksa lebih lanjut, sehingga '+subj+' telah memeriksa '+caveat+'.','Telah mengubah waktu dan sehingga menambah akibat yang tidak dinyatakan.'),
 R(upper18(caveat)+' dan '+limit+' akan diperiksa seluruhnya pada pertemuan berikutnya oleh '+subj+'.','Kalimat (6) hanya merencanakan pemeriksaan '+caveat+', bukan kedua faktor.')],'EYD V — Tanda titik koma');
 case 4:return Q('Penempatan kalimat','Sedang','Kalimat “Kedua faktor yang belum ditelaah tersebut membatasi penafsiran perbandingan.” sebaiknya disisipkan tepat sebelum kalimat yang memerinci tindak lanjut pemeriksaan '+caveat+', yaitu …',[
 R('(6)','Kalimat (5) memperkenalkan kedua faktor dan (6) merinci tindak lanjut terhadap salah satunya; posisi sebelum (6) memberi rujukan dan transisi.'),
 R('(2)','Kedua faktor belum diperkenalkan.'),
 R('(3)','Uraian perbandingan baru dimulai.'),
 R('(5)','Rujukan kedua faktor mendahului anteseden pada (5).'),
 R('(8)','Tindak lanjut pemeriksaan pada (6) sudah disebut; posisi tidak memenuhi syarat tepat sebelum rincian itu.')]);
 case 5:return Q('Kepaduan paragraf','Sedang','Dalam bacaan mengenai '+goal+', fungsi (5) adalah …',[
 R('membatasi tafsir data '+A+' dan '+B+' sebelum pemeriksaan lanjutan','Namun menghubungkan temuan dengan informasi yang belum tersedia.'),
 R('menjelaskan penyebab perbedaan hasil '+A+' dan '+B,'Penyebab belum diteliti.'),
 R('menambahkan rincian prosedur pencatatan '+metricSafe19(c),'Kalimat tersebut berisi keterbatasan, bukan prosedur.'),
 R('menyatakan bahwa sasaran '+goal+' telah tercapai','Tidak ada klaim keberhasilan menyeluruh.'),
 R('merinci pelaksanaan pemeriksaan '+caveat+' yang telah selesai','Pemeriksaan masih direncanakan pada (6).')]);
 case 7:{
 const words=spellTriple19(c),forms=words.map(w=>w[0]),variants=[[0,0,0],[1,0,0],[0,1,0],[0,0,1],[1,1,0]];
 const opts=variants.map((v,i)=>R(v.map((x,j)=>words[j][x]).join(', '),i===0?'Ketiga bentuk baku: '+forms.join(', ')+'.':v.map((x,j)=>x?'“'+words[j][1]+'” semestinya “'+words[j][0]+'”.':'').filter(Boolean).join(' ')+' Bentuk lainnya tidak perlu diubah.'));
 return Q('Penulisan kata serapan','Sedang','Pilih kelompok istilah baku untuk draf '+goal+' berikut.',opts,'KBBI dan EYD V — Kata serapan',['Periksa ketiga bentuk sebagai lema baku, bukan sekadar bunyi yang lazim.',opts[0][1],'Uji setiap pilihan: kesalahan pada satu kata saja membuat kelompok tidak tepat.']);
 }
 case 10:{
 const cap=t=>t.split(' ').map((w,i)=>i===0||!['dan','di','ke','dari','yang','untuk','pada','dengan','atas','atau'].includes(w)?upper18(w):w).join(' ');
 return Q('Judul bacaan','Sedang','Judul yang paling mewakili tujuan, temuan, dan batas bacaan adalah …',[
 R(cap(title+' dan Evaluasi Cara Pelaksanaannya'),'Judul merangkum sasaran serta penilaian kedua metode, termasuk batas hasil.'),
 R(cap('Pengaruh '+caveat+' terhadap Hasil '+A),'Pengaruh faktor belum diperiksa.'),
 R(cap('Prosedur Penerapan '+B+' dalam '+title),'Bacaan tidak memberikan petunjuk penerapan '+B+'.'),
 R(cap('Perbandingan Hasil tanpa Pemeriksaan Lanjutan'),'Pemeriksaan lanjutan direncanakan.'),
 R(cap('Penetapan '+A+' sebagai Metode Pilihan'),'Tidak terdapat keputusan memilih metode.')]);
 }
 case 14:return Q('Melengkapi paragraf','Sulit','Kalimat pengisi (7) yang menghubungkan rencana pemeriksaan pada (6) dengan langkah lanjutan (8) adalah …',[
 R('Informasi mengenai '+caveat+' dapat memperjelas batas penilaian hasil.','Informasi meneruskan objek pemeriksaan pada (6), sekaligus memberi alasan untuk tindak lanjut (8).'),
 R('Informasi mengenai '+caveat+' telah membuktikan penyebab perbedaan hasil.','Pemeriksaan belum dilakukan.'),
 R('Penilaian terhadap '+A+' dan '+B+' dapat diselesaikan sebelum faktor diperiksa.','Bertentangan dengan batas (5) dan rencana (6).'),
 R('Catatan tentang '+caveat+' akan menggantikan seluruh data pengamatan.','Data awal tetap relevan; faktor melengkapi bukan mengganti.'),
 R('Pemeriksaan '+caveat+' akan meniadakan kebutuhan mencatat hasil berikutnya.','Kalimat (8) justru menyatakan langkah lanjutan.')]);
 default:{const q=oldPBM19(c,k,p);q.bankVersion=19;if(k===15)q.level='Sedang';if(k===8)q.level='Mudah';return q;}
 }
};
function metricSafe19(c){return c.metric}
const commonSpell19=SPELL18.slice(0,18);
function spellTriple19(c){
 const i=(c.ci*7+c.v)%commonSpell19.length;
 return [commonSpell19[i],commonSpell19[(i+5+(c.v%3))%commonSpell19.length],commonSpell19[(i+11)%commonSpell19.length]];
}
// Verify hypothetical answers independently by extracting positional differences in examples.
// No use of the generating enc() function, case index, or its selected correct option.
function decode19(q){
 const lines=q.p.split('\n').map(x=>x.split(' = '));if(lines.length<4||lines.some(x=>x.length!==2))return null;
 const [base,actor,verb,obj]=lines.slice(0,4).map(x=>x[1].split(' '));
 const diff=other=>base.findIndex((x,i)=>x!==other[i]);
 const ai=diff(actor),vi=diff(verb),oi=diff(obj);if(new Set([ai,vi,oi]).size!==3||[ai,vi,oi].some(x=>x<0))return null;
 const target=q.q.includes('“petugas')||q.q.includes('“Apakah petugas')?base[ai]:actor[ai];
 const natural=lines[3][0].replace(/^petugas mencatat /,'');
 const objToken=q.q.includes(natural)?obj[oi]:base[oi];
 const out=base.slice();out[ai]=target;out[vi]=verb[vi];out[oi]=objToken;
 const passive=lines.find(x=>x[0]==='Bentuk pasif contoh pertama');
 if(passive){return passive[1].split(' ').map(x=>x===base[ai]?target:x===base[oi]?objToken:x.startsWith(base[vi])?verb[vi]+x.slice(base[vi].length):x).join(' ')}
 const plural=lines.find(x=>x[0].includes(' banyak '));
 if(plural){const pluralToken=plural[1].split(' ')[oi];out[oi]=objToken+pluralToken.slice(base[oi].length);}
 const neg=lines.find(x=>x[0].includes(' tidak '));
 if(neg)return neg[1].split(' ')[0]+' '+out.join(' ');
 const ask=lines.find(x=>x[0]==='Bentuk pertanyaan dari contoh pertama');
 if(ask)return out.join(' ')+ask[1].slice(lines[0][1].length);
 return out.join(' ');
}
function validateRule19(q,c,k){
 if(q.t==='Bahasa hipotetis')return decode19(q);
 if(!c&&q.t==='Hiponim dan hipernim'){
  const m=q.p.match(/Perhatikan kata (.+) dan (.+)\.$/);
  if(m){const matches=q.o.filter(o=>LEX18.some(([cat,items])=>cat===o&&items.includes(m[1])&&items.includes(m[2])));return matches.length===1?matches[0]:null;}
 }
 if(!c&&q.t==='Hubungan antarkata'&&!q.group){
  const m=q.q.match(/sama dengan (.+) adalah/);
  if(m){const classes=LEX18.filter(([_,items])=>items.includes(m[1]));if(classes.length===1){const bad=q.o.filter(o=>!classes[0][1].includes(o));return bad.length===1?bad[0]:null;}}
 }
 if(!c&&q.t==='Analogi kata'&&!q.group){
  const ok=q.o.filter(o=>{const [a,b]=o.split(' : ');return LEX18.some(([cat,items])=>cat===a&&items.includes(b));});return ok.length===1?ok[0]:null;
 }
 if(!c)return null;
 const ed=editContext18(c);
 if(q.s==='PPU'&&k===3)return comparison19(c);
 if(q.s==='PBM'){
  if(k===2)return 'Para anggota akan '+c.next+'.';
  if(k===7)return spellTriple19(c).map(w=>w[0]).join(', ');
  if(k===8)return 'Namun, '+c.caveat+' dan '+c.limit+' belum diperiksa lebih lanjut.';
  if(k===9)return 'Pada hari '+ed.day+', catatan itu akan di'+ed.verb+' di '+ed.place+'.';
  if(k===11)return ed.day.toLowerCase();
  if(k===12)return 'di'+ed.verb+' di '+ed.place;
  if(k===15)return upper18(c.caveat)+' akan diperiksa oleh '+lower18(c.team)+' pada pertemuan berikutnya.';
 }
 return null;
}
const audit19={structural:0,ruleChecked:0,editorial:0,context:0,cues:0,issues:[],levels:{},patterns:{}};
const used19=new Set();
function install19(q,old,c,k,editorial=false){
 q.id=old.id;q.code16='B19-'+q.id;q.bankVersion=19;q.group=old.group;q.theme=old.theme;q.pattern18=old.pattern18;
 if(editorial){q.editorial19=true;q.theme=editorial[0];q.structure19=editorial[1];q.group=old.s+'-ed19-'+editorial[2];q.pattern18=old.s+'-editorial-'+editorial[2]+'-'+k;}
 // One-step analogies do not merit "Sulit"; mark by reasoning task rather than option length.
 if(q.t==='Analogi kata'&&q.level==='Sulit')q.level='Sedang';
 const answer=q.o[q.a],expected=validateRule19(q,c,k);
 const structural=q.o.length===5&&new Set(q.o.map(s=>s.trim())).size===5&&typeof answer==='string'&&q.o.every(o=>typeof q.why[o]==='string'&&q.why[o].trim().length>0)&&new Set(Object.values(q.why)).size===5&&q.steps.length>=2&&!used19.has(signature(q));
 if(!structural)audit19.issues.push({id:q.id,type:'struktur',stem:q.q});
 else audit19.structural++;
 used19.add(signature(q));
 if(expected!==null){
  if(expected!==answer||q.o.filter(x=>x===expected).length!==1)audit19.issues.push({id:q.id,type:'kunci',expected,answer});
  else audit19.ruleChecked++;
  q.review19='Aturan / inferensi terukur';
 }else if(editorial){audit19.editorial++;q.review19='Paket inti — tinjauan internal';}
 else{audit19.context++;q.review19='Pemeriksaan struktur; telaah semantik lanjutan';}
 audit19.levels[q.level]=(audit19.levels[q.level]||0)+1;
 if(cue19(q))audit19.cues++;
 return q;
}
const new19=[];
for(const sub of ['PPU','PBM']){
 const authored=editorial19.filter(x=>x[0]===sub);
 // Replace full packs, retaining the 10,000-item cap and five-question clustering.
 const targets=new Map(authored.map((a,i)=>[Math.floor((i+.5)*packIndex8[sub].length/authored.length),[a,i]]));
 for(let j=0;j<packIndex8[sub].length;j++){
  const pack=packIndex8[sub][j],entry=targets.get(j),[ci,v]=pack[0].group.match(/c(\d+)-(\d+)$/).slice(1).map(Number);
  const c=makeScenario18(ci,v);
  const p=sub==='PPU'?passage18(c.s):draftPBM18(c,pack.some(q=>q.pattern18.endsWith('-14')));
  const updated=pack.map((old,i)=>{
   if(entry){
    const [[s,theme,structure,lines,tasks],index]=entry,[topic,level,stem,good,why,others,rule]=tasks[i];
    const q=question19(s,topic,level,passage18(lines),stem,[[good,why],...others],rule||'Analisis konteks dan kaidah bahasa',['Tentukan fokus pertanyaan dan posisi bukti dalam teks.',why,'Uji alternatif: periksa perubahan makna, rujukan, atau kaidah yang dilanggar.']);
    return install19(q,old,null,i,[theme,structure,index]);
   }
   const k=Number(old.pattern18.split('-').pop()),q=sub==='PPU'?makePPU18(c,k,p):makePBM18(c,k,p);
   return install19(q,old,c,k);
  });
  packIndex8[sub][j]=updated;new19.push(...updated);
 }
}
for(const old of bank.filter(q=>!q.group))new19.push(install19({...old},old,null,null));
new19.sort((a,b)=>a.id-b.id);
bank.length=0;bank.push(...new19);bankIndex.clear();seen8.clear();
for(const q of bank)for(const t of ['*',q.t]){const k=q.s+'|'+q.level+'|'+t;const list=bankIndex.get(k)||[];list.push(q);bankIndex.set(k,list)}
for(const s of ['PPU','PBM'])for(const l of LEVELS)levelTopicMap[s][l]=[...new Set(bank.filter(q=>q.s===s&&q.level===l).map(q=>q.t))];
const after19=stats19(bank);
// Expose item audit to tests and quality page, never claim a structural check is independent expert review.
if(audit19.issues.length)console.warn('Audit v19:',audit19.issues.length,'items',audit19.issues.slice(0,5));
