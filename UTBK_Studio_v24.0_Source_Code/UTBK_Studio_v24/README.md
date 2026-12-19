# UTBK Studio — PPU & PBM
Web latihan mandiri berbahasa Indonesia. Tidak membutuhkan API key, login, database, paket npm, atau server eksternal.

## Menjalankan
1. Ekstrak ZIP ke sebuah folder.
2. Buka folder di VS Code.
3. Klik dua kali index.html untuk membukanya di browser, atau pakai Live Server.
4. Alternatif: jalankan `python -m http.server 8000` dari folder proyek, lalu buka http://localhost:8000.

## Struktur
- index.html: kerangka halaman
- style.css: UI responsif, light/dark theme
- app.js: navigasi, pengaturan sesi, koreksi, pembahasan, tryout, waktu, statistik, soal favorit, ulangan
- generator.js: pembuat soal dari kombinasi konteks dan template dengan kunci deterministik
- bank.js: 40 pertanyaan orisinal tambahan (20 PPU, 20 PBM)

## Memodifikasi
Untuk menambah variasi, ubah array kosakata/konteks dalam generator.js, atau tambah fungsi template dalam pp (PPU) / pb (PBM). Fungsi make() mengacak pilihan jawaban dan menyimpan indeks kunci. Setiap template harus memiliki 1 pilihan benar dan 4 distraktor unik. Tambahkan topik baru pada topics (app.js), serta aturan untuk PBM pada rules (generator.js).
Untuk menambah soal tetap, tambahkan pemanggilan ppu(...) / pbm(...) pada bank.js.
Ganti warna melalui CSS variables di awal style.css.

## Catatan
Sesi latihan tidak dibatasi. Generator lokal membuat kombinasi secara acak dan berusaha menghindari duplikasi dalam satu sesi, tetapi variasi unik tetap terbatas; soal bisa berulang terutama pada pilihan topik sempit. Bukan generator AI.
Pembahasan EYD V untuk ejaan, KBBI untuk bentuk/makna kata, serta tata bahasa dan konteks untuk materi lainnya.
Soal bukan soal resmi UTBK. Nilai = benar / jumlah soal × 100, bukan skor IRT.
Riwayat dan favorit disimpan di localStorage pada browser dan origin yang sama; data tidak terkirim ke server. Jika browser membatasi penyimpanan file lokal, jalankan dengan Live Server atau HTTP server lokal.
Rujukan: https://ejaan.kemendikdasmen.go.id/ dan https://kbbi.kemendikdasmen.go.id/

## v3 — Studio belajar
- experience.js: navigasi horizontal dan tampilan editorial, latihan kilat, petunjuk, eliminasi pilihan, sorotan bacaan, streak, rekomendasi materi dari riwayat, kartu materi interaktif.
- app.js: basis state dan logika sesi; experience.js memuat tampilan serta fitur baru.
- Jalankan `node test.js` untuk pengujian fungsi inti. Buka index.html menggunakan Live Server atau server lokal.

## v4 — Midnight amber dan 101 kartu materi
- Tampilan dua palet gelap: plum/tembaga dan espresso/amber, tanpa latar layar putih.
- more-cards.js: 91 kartu tambahan (total 101), pencarian, kategori, acak kartu dan filter belum dipahami.
- 10 kartu v3 tetap mempertahankan indeksnya sehingga status sudah dipahami kompatibel.

## v5 — Matching Gradient
- Palet referensi: #845EC2, #2C73D2, #0081CF, #0089BA, #008E9B, #008F7A.
- Gradasi diterapkan pada hero, identitas visual, tombol, kartu, flashcard, dan indikator progres; latar kedua tema tetap gelap.
- Tidak ada perubahan pada generator soal, kartu materi, dan penyimpanan progres.

## v6 — Bank dan tingkat kesulitan
- 220 soal tetap orisinal: 40 mudah, 92 sedang, 88 sulit. Campuran tingkat mengatur distribusi pilihan.
- advanced.js: bank bacaan, penyuntingan, urutan kalimat, pernyataan sesuai teks, evaluasi bukti, konjungsi, dan variasi generator per topik/tingkat.
- Penjelasan: konsep, langkah, analisis semua opsi, tautan pedoman resmi EYD V atau KBBI sesuai materi. Untuk soal lama yang hanya memiliki penjelasan umum, analisis opsi disusun dari kaidah dan perbedaan terhadap kunci.
- Hasil sesi menampilkan penguasaan menurut tingkat kesulitan. Tingkat kesulitan merupakan label pedagogis, bukan hasil kalibrasi IRT SNPMB.
- Generator dapat membuat sesi berulang tanpa batas; menghindari duplikasi dalam sesi dan 600 tanda soal terakhir bila ruang variasi mencukupi. Jumlah kombinasi unik tetap terbatas, terutama pada topik sempit.
- Rujukan EYD: https://ejaan.kemendikdasmen.go.id/ ; PDF resmi: https://badanbahasa.kemendikdasmen.go.id/resource/doc/files/SK_EYD_Edisi_V_16082022.pdf

## v7 — 10.000 soal
- mass-bank.js membentuk katalog tetap 10.000 soal secara deterministik: 5.000 PPU + 5.000 PBM. Setiap subtes: 1.500 mudah, 1.750 sedang, 1.750 sulit.
- 220 soal awal dipertahankan; 9.780 tambahan merupakan varian terstruktur dari konteks, tema, kaidah, bentuk bacaan dan distractor, bukan hanya mengacak posisi jawaban.
- Soal sedang dan sulit memakai alasan masing-masing opsi; soal sulit PBM menguji penyuntingan lintas kalimat. Soal mudah memakai pembahasan berbasis kaidah.
- Bank tetap terbatas 10.000; sesi generator dapat berlangsung terus dengan peluang pengulangan. Bukan soal resmi atau tingkat yang dikalibrasi SNPMB, dan bukan 10.000 soal yang ditulis serta ditelaah satu per satu oleh pakar.
- Jalankan node test.js untuk mengecek jumlah, distribusi, keunikan tanda soal, kelengkapan opsi, filter, dan fungsi latihan.

## v8 — Kurikulum latihan dan simulasi
- curriculum.js membangun ulang katalog deterministik: tepat 10.000 soal (5.000 PPU dan 5.000 PBM, masing-masing 1.500 mudah, 1.750 sedang, 1.750 sulit).
- 30 teks dasar bertema sains, teknologi, kesehatan, ekonomi, sosial, budaya. Dengan variasi konteks dan pertanyaan: 600 paket PPU dan 600 paket PBM, masing-masing 5 butir. Total 6.000 butir berbasis paket, 4.000 butir latihan mandiri. Varian tidak sama dengan 10.000 soal yang ditulis dan ditelaah satu per satu.
- Mode campuran mempertahankan paket bacaan berurutan; filter kesulitan/topik dapat menampilkan butir terpisah. Generator menambah variasi dari paket lokal secara langsung; latihan dapat diulang tanpa batas, soal tetap mungkin berulang.
- Simulasi PPU 20 soal/15 menit dan PBM 20 soal/25 menit, hitung mundur serta pengumpulan otomatis. Acuan waktu: kerangka UTBK 2026 (https://snpmb.id/fr/), jumlah soal: informasi SNPMB 2027 (https://files.snpmb.id/web2027/Informasi%20SNPMB%202027.pdf). Bukan simulasi lengkap seluruh UTBK.
- Penjelasan berbasis opsi dan langkah, tautan kerangka SNPMB, KBBI dan EYD V. Kunci dari konstruksi soal, bukan koreksi AI atau skor resmi IRT. Label kesulitan adalah perkiraan pembelajaran dan belum ditelaah ahli satu per satu.
- Tema Matching Gradient, fitur interaktif dan 101 flashcard tetap dipertahankan.
- Pengujian: node test.js mengecek jumlah/distribusi, tanda unik, setiap pilihan memiliki alasan, semua topik, paket berurutan, simulasi dan timer, serta alur latihan.

## v9 — Audit kualitas dan keragaman isi
- 60 teks dasar orisinal (sebelumnya 30), enam bidang; 1.200 paket varian, masing-masing 5 soal. 5.000 PPU dan 5.000 PBM tetap, dengan pembagian tingkat sama.
- Menambah jenis materi PBM: penulisan huruf, kata depan, pengurutan kalimat, pelengkapan paragraf, dan pemvariasian kalimat.
- Memperbaiki rujukan pada bacaan dan penomoran dua kalimat yang disunting, serta mencegah dua paket dari teks dasar yang sama muncul dalam satu sesi campuran per subtes.
- quality.js menjalankan audit otomatis saat memuat bank: ID, lima opsi berbeda (kapitalisasi dipertahankan), indeks kunci, alasan tiap opsi, langkah pembahasan, duplikasi tampilan tanpa memperhatikan urutan opsi, beberapa acuan kalimat, distribusi kunci, dan cakupan jenis soal.
- Menu Audit soal menampilkan metrik aktual dan mengekspor laporan JSON. Tombol Laporkan soal menyimpan alasan dan catatan di browser saja; tidak mengirim data ke server atau mengubah kunci otomatis.
- Jalankan node test.js untuk pengujian. Audit struktur tidak membuktikan validitas semantik setiap butir. Varian tetap diturunkan dari pola dasar; kesetaraan kesulitan UTBK, validasi ahli, dan uji psikometrik belum dilakukan.
- Preview browser desktop: halaman audit, konfigurasi latihan, pemilihan jawaban, pembahasan, dan pembukaan formulir laporan diperiksa.

## v10–v12 — Pembelajaran adaptif, akun dan rencana personal
- adaptive.js: memakai jawaban terperinci dari sesi selesai (benar/salah, level, indikator bantuan), tidak menyimpulkan materi tanpa data sebagai kelemahan. Analisis menggunakan 20 jawaban terbaru per topik; 5 sampel minimum untuk status penguasaan. Riwayat versi lama tetap masuk statistik keseluruhan, tetapi tidak digunakan sebagai bukti mandiri karena tidak memiliki data bantuan/soal individual.
- Mode adaptif memilih 5–30 soal dari bank tetap, menimbang prioritas materi, menjaga keseimbangan PPU/PBM jika memungkinkan, menghindari duplikasi sesi dan mengutamakan butir yang belum dijawab baru-baru ini. Soal berikutnya dipilih saat maju; setelah dua jawaban mandiri benar tingkat dinaikkan, dua salah diturunkan, bila tersedia. Soal yang belum dibuka tidak dimasukkan ke daftar kesalahan ketika sesi diakhiri lebih awal.
- Rencana belajar personal: fokus subtes, 5–30 soal/hari, target akurasi 70–90%, waktu tersedia 10–45 menit. Rekomendasi panjang sesi berdasarkan sisa target dan perkiraan 1,5 menit/soal (bukan batas waktu). Tinjau materi salah/berbantuan setelah satu hari; materi benar mandiri menggunakan jarak pengulangan 2–8 hari berdasarkan runtun benar.
- Analitik: aktivitas 7 hari, ketepatan mandiri versus semua sesi, peta 30 topik, status sampel awal, prioritas dan riwayat. Tidak memprediksi peluang kelulusan atau skor IRT. Tingkat sulit tetap label pedagogis dari v9, bukan estimasi psikometrik.
- account.js + snapshot.js: cadangan dan pemulihan JSON lokal, dan cadangan akun dengan autentikasi milik platform Sites. Data yang dicadangkan: riwayat, soal tersimpan, kesalahan, kartu dipahami, preferensi. Laporan audit lokal dan tema tidak disinkronkan. Penyimpanan cloud manual, dengan konfirmasi saat mengganti/menghapus cadangan dan pemeriksaan revisi untuk mencegah konflik. Batas 900 KB per cadangan online; file JSON menjadi pilihan untuk data lebih besar.
- Worker: worker/api.mjs memakai D1 dan identitas autentikasi platform pada server, bukan autentikasi buatan browser. Data dipisah berdasarkan ID pengguna; tanpa identitas, endpoint ditolak. SQL migrasi berada di drizzle/. Tidak perlu dan tidak menyimpan token atau kata sandi. Nama/identitas pengguna tidak dimasukkan ke file cadangan. Database tidak dipakai untuk menyimpan bank soal.
- Buka index.html atau standalone.html secara lokal; seluruh latihan/analitik/rencana berjalan offline. Untuk publikasi server, gunakan Sites dengan binding D1 DB dan terapkan migrasi drizzle/0000_progress.sql. Hosting lain memerlukan adaptasi autentikasi tepercaya dan binding database, jangan mempercayai header identitas langsung dari klien. Build: `node build.mjs` (menghasilkan dist/server/index.js dan standalone.html). Test: `node test.js` serta `node test-worker.mjs` dengan Node.js 24+.
- Validasi otomatis mencakup seluruh katalog, alur latihan, adaptif naik/turun tingkat, simpan dan pulihkan cadangan, serta SQL aktual di SQLite dengan simulasi binding D1. Pemeriksaan browser di desktop menunjukkan mode adaptif naik dari sedang ke sulit setelah dua jawaban benar tanpa bantuan, serta halaman rencana dan analitik tampil. Data produksi tidak diubah untuk testing.

## v16.0 — pengembangan belajar personal 2027
- Katalog tetap 10.000 dengan ID lama; 36 soal editorial terpisah (12 paket, 6 tema, 3 soal per paket), setiap pilihan memiliki alasan spesifik. Tingkat kesulitan pedagogis, belum dikalibrasi terhadap hasil ujian atau diverifikasi ahli independen.
- Pemeriksaan tambahan pada seluruh 10.036 butir: normalisasi opsi (mempertahankan kapitalisasi PBM), kecukupan dan perbedaan alasan, rujukan kalimat, serta heuristik panjang kunci. Sinyal panjang bukan kesalahan akademis otomatis. Soal dilaporkan dikecualikan dari simulasi, sesi editorial, pengulangan, dan pemilihan adaptif.
- Simulasi 20 soal PPU/PBM sesuai paparan resmi SNPMB 2027 halaman 23 (https://files.snpmb.id/web2027/Informasi%20SNPMB%202027.pdf#page=23); waktu latihan 15/25 menit menggunakan acuan kerangka sebelumnya; proporsi tipe dan tingkat adalah desain latihan, bukan distribusi resmi.
- Keyakinan opsional, waktu aktif per soal dengan kunjungan ulang, pola kesalahan, pengulangan 1/3/7/14/30 hari belajar, dan status kesiapan latihan minimal 3 sesi per subtes. Tidak meniru skor UTBK/IRT atau menjanjikan kelulusan.
- Metadata disimpan sebagai properti opsional dalam riwayat skema 12 agar cadangan lama dapat dipulihkan; tidak mengubah tabel database, akses privat, kartu, atau data akun. Pengulangan dihitung dari riwayat; hapus riwayat juga menghapus bukti jadwal. Laporan kualitas tetap lokal.
- Pengujian: `node build.mjs && node test.js && node test-v16.js && node test-account.mjs && node test-worker.mjs`. Pengujian pengguna nyata sengaja tidak dilakukan.

### v17 — Reference-based question engine
Reference PDF is scanned, 112 pages; separately numbered exercise sections PBM PDF pp.22–39 (115), PPU pp.61–81 (133), hypothetical language pp.108–109 (12). Counts are end numbering, not official exam guarantees. All 10,000 catalogue IDs are preserved; 24 additional original passage-based items and 120 original hypothetical-language structured variants supplement the 36 existing editorial items. Reference-informed qualitative topic priorities, recency, difficulty and group integrity guide mixed practice and timed simulations. Original text/choices are not reproduced from the PDF. The reference is not a certified 2027 test and the catalogue is not manually expert-validated. Run `node test-v17.js` for integration checks.

### v18 — complete 10,000-item catalogue rebuild
The active catalogue is replaced completely by `bank18-data.js` and `bank18.js`: 5,000 PPU (800 reading sets × 5, 600 lexical tasks, 400 hypothetical language tasks) and 5,000 PBM (1,000 reading sets × 5). 80 independently written situation seeds, 5 evidence structures and 40 question-generator families; all generated exercise observations are fictional. The passage variants vary evidence, comparative outcomes and selected question forms. All 10,000 visible signatures are different from the previous catalogue; every new item retains its own stable B18 code. Older history, favorites and mistakes are preserved as historical snapshots. Practice, reference, passage-themed, timed simulation, adaptive and scheduled review use the rebuilt bank; generator mode can construct additional original variations. The PDF informed qualitative patterns, not certified 2027 frequencies or individual copyrighted items. The bank is structurally tested, not expert-certified or 10,000 independently authored human questions.
Run `node build.mjs` and `node test-v18.js` for the active catalogue. Older test suites exercise the legacy modules for regression. The snapshot schema remains backward compatible.

### v19 — academic quality revision
10,000 canonical items, 5,000 per subtest. Keeps 1,800 five-question groups, including 12 newly written editorial packs (60 questions); generator remains local and can repeat patterns. Original editorial packs include non-numeric explanations, comparisons, counterarguments, chronology, and problem–solution writing. All items have five alternatives and per-option rationales. 
Automated item audit: 10,000 structural checks; 3,546 deterministic key/rule checks (comparison, artificial language, selected word relations/ejaan); 60 authored editorial items; 6,394 still need independent semantic review. These categories are disjoint, and automated checks do not imply expert endorsement. 5,022 distinct stem/option combinations vs 3,370 in v18 ignoring passage, 40 length-cue flags vs 1,730. Difficulty is a pedagogical rubric only, not psychometrically calibrated. Old saved questions/history remain readable; current catalogue uses B19 keys. Test: node test-v19.js; node test-account.mjs; node test-worker.mjs.

### v20 — internal academic review across the catalogue
Preserves 10,000 canonical questions, 5,000 per subtest. All displayed options are evaluated against a separate rule/criterion in bank20.js; a unique match must equal the key. This checks every instance but does not amount to independent human expert validation. 3,206 contextual variants are reviewed via family-specific semantic criteria and evidence from the numbered text; 80 individually written editorial questions are checked against explicit criteria. Remaining items use lexicon, syntax, spelling, word relation, data or reference deduction criteria. 225 evaluation-information items were rewritten to compare varying levels of a factor instead of merely controlling one level; four additional original reading sets (20 questions) cover affix meaning, cohesion and editing. All local generated packs must pass the same review before entering a session; failed packs fall back to checked catalogue packs. Prior history and saved questions remain intact; legacy practice substitutes checked equivalents by topic only if necessary. Audit lookup exposes evidence by canonical ID. Results: 10,000 checks, 10,000 unique matches, 0 conflicts with internal criteria; no claim of empirical equivalence with any commercial book or official exam, or external expert review.
Run node build.mjs, node test-v20.js, node test-account.mjs, node test-worker.mjs. Regression includes wrong-key mutation and shuffled-option tests for all 10,000 questions.

## UTBK Studio v24.0 — release notes (19 December 2026)
Use this release's current entry points: `index.html`, `standalone.html`, `node build.mjs`, and `node test-v24.js`. Older descriptions above document previous versions. Run `node test-account.mjs` and `node test-worker.mjs` (Node with built-in SQLite support) for synthetic account and server tests. The standalone file works locally without the server; account backup requires authenticated hosting. Never expose server credentials.

The active catalogue retains 10,000 questions, 9,000 for daily learning and 1,000 reserved in 50 fixed simulation papers. 180 questions were directly authored, including 100 added in v24, and 9,820 are generated. The daily target of 6,000 directly authored questions is not yet met. Internal checks are structural and check correct keys against programmed criteria; they do not establish independent academic validity. See the accompanying audit and report. The generator remains available for additional practice; a repeat or similar pattern may occur. Simulation time settings (15/25 min) are practice assumptions, not confirmed official 2027 subtest timings. Existing local history and account backup schema remain compatible; exposure information is merged conservatively. The source contains correct answers, so treat the reserved bank as a practice holdout, not a secure exam.
