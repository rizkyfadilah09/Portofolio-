/* ==========================================================================
   DATA PORTOFOLIO — Rizky Fadilah
   Seluruh teks telah dirapikan mengikuti EYD V agar lugas, profesional,
   dan nyaman dibaca di perangkat mobile maupun desktop.
   Teks di dalam {kurung kurawal} akan tampil dengan aksen serif miring.
   ========================================================================== */

window.PORTOFOLIO = {
  // ---------- Identitas ----------
  nama: "Rizky Fadilah",
  namaPendek: "Rizky",
  kota: "Bekasi, Indonesia",
  fotoHero: "assets/profile/hero-portrait.webp",
  fotoHeroAlt: "Potret Rizky Fadilah mengenakan kemeja batik",
  fotoTentang: "assets/profile/about-portrait.webp",
  fotoTentangAlt: "Foto Rizky Fadilah dengan latar studio terakota",
  email: "rickyfadilah09@gmail.com",
  whatsapp: "https://wa.me/6282113862669",
  sosial: [
    { nama: "Email", url: "mailto:rickyfadilah09@gmail.com", ikon: "email" },
    { nama: "LinkedIn", url: "https://www.linkedin.com/in/rizky-fadilah-b03857290", ikon: "linkedin" },
    { nama: "Instagram", url: "https://www.instagram.com/rickyfadilah09", ikon: "instagram" },
    { nama: "WhatsApp", url: "https://wa.me/6282113862669", ikon: "whatsapp" }
  ],

  // ---------- Hero ----------
  hero: {
    sapaan: "Halo, saya Rizky Fadilah",
    judulUtama: "Banker yang membangun",
    judulAksen: "solusi web, data & AI",
    lead: "Berpengalaman lebih dari tiga tahun di operasional perbankan, kini mendalami Sistem Informasi, data analytics, AI, dan front-end development untuk mengubah tantangan kerja nyata menjadi aplikasi web yang praktis dan siap pakai.",
    meta: [
      { ikon: "bank", teks: "Back Office · Bank Ina Perdana" },
      { ikon: "campus", teks: "Sistem Informasi · Universitas Terbuka" },
      { ikon: "pin", teks: "Bekasi, Indonesia" }
    ],
    kartuApung: {
      ikon: "award",
      judul: "19+ Sertifikasi Terverifikasi",
      sub: "Google, Microsoft, Vanderbilt & BCA"
    }
  },

  // ---------- Pernyataan (Nilai Inti) ----------
  pernyataan: {
    eyebrow: "Mengapa perbankan dan teknologi?",
    teks: "Di perbankan, ketelitian adalah standar kerja harian. Di dunia teknologi, ketelitian yang sama menghasilkan data yang akurat dan produk digital yang benar-benar bisa diandalkan. Saya memadukan keduanya.",
    kolomKiriJudul: "Latar Operasional Perbankan",
    kiri: [
      { ikon: "users", teks: "Layanan Nasabah & Customer Experience" },
      { ikon: "wallet", teks: "Transaksi Kas & Non-Tunai" },
      { ikon: "briefcase", teks: "Back Office & General Affair" }
    ],
    kolomKananJudul: "Fokus Pengembangan Teknologi",
    kanan: [
      { ikon: "chart", teks: "Data Analytics & SQL" },
      { ikon: "spark", teks: "Generative AI & Prompt Engineering" },
      { ikon: "code", teks: "Front-End Web Development" }
    ]
  },

  // ---------- Karya Pilihan ----------
  karya: {
    eyebrow: "Karya pilihan",
    judul: "Proyek web yang {dibangun mandiri}",
    subjudul: "Alat bantu praktis berbasis web yang dirancang dari kebutuhan nyata—mulai dari kesehatan harian hingga efisiensi operasional kliring perbankan.",
    daftar: [
      {
        id: "kalkulator-bmi",
        kategori: "Kesehatan & Kalkulasi",
        label: "Kalkulator BMI",
        judul: "Berat ideal yang {mudah dipahami}",
        pratinjau: "assets/projects/bmi-preview.webp",
        tautan: "https://bmitracker-rizky.vercel.app/",
        klien: "Proyek Pribadi",
        peran: "Pengembang Web",
        tahun: "2026",
        tag: ["HTML / CSS / JS", "Standar WHO & Asia-Pasifik", "Rumus Broca", "Mifflin-St Jeor"],
        ringkas: "Kalkulator indeks massa tubuh dan berat badan ideal yang menyajikan rekomendasi target berat, kebutuhan kalori harian (TDEE), serta panduan kebiasaan sehat yang disesuaikan dengan profil pengguna.",
        tantangan: "Banyak orang mengetahui angka BMI mereka, namun bingung menentukan langkah berikutnya. Saya merancang aplikasi ini agar siapa pun dapat langsung membaca kondisi fisiknya dan mengetahui tindakan nyata yang perlu dilakukan.",
        dilakukan: "Aplikasi menghitung skor dan kategori BMI berdasarkan acuan WHO serta Asia-Pasifik, memperkirakan rentang berat ideal dengan rumus Broca, dan menghitung kebutuhan energi harian (TDEE) memakai metode Mifflin-St Jeor. Hasilnya dilengkapi strategi pola makan, latihan fisik, dan kualitas tidur.",
        hasil: "Pengguna memperoleh gambaran komposisi tubuh yang utuh—posisi BMI di skala, selisih menuju berat ideal, target makronutrisi, hingga rencana kebiasaan harian dalam satu tampilan yang bersih dan responsif.",
        statistik: [
          { b: "2", t: "Standar acuan: WHO dan Asia-Pasifik" },
          { b: "3", t: "Komponen utama: BMI, Broca, dan TDEE" },
          { b: "100%", t: "Berjalan langsung di peramban tanpa instalasi" }
        ],
        bagian: [
          { t: "Skor dan kategori BMI (WHO & Asia-Pasifik)", p: "Mandiri" },
          { t: "Estimasi rentang berat badan ideal (Broca)", p: "Mandiri" },
          { t: "Perhitungan kalori & makronutrisi harian (Mifflin-St Jeor)", p: "Mandiri" },
          { t: "Panduan pola makan, olahraga, dan istirahat", p: "Mandiri" }
        ],
        pelajaran: "Angka saja tidak pernah cukup. Visualisasi yang baik harus mengarahkan pengguna pada langkah nyata berikutnya."
      },
      {
        id: "kode-bank",
        kategori: "Operasional Perbankan",
        label: "Konverter Kode Bank",
        judul: "Kode bank SKN {dalam skala besar}",
        pratinjau: "assets/projects/bank-preview.webp",
        tautan: "https://konvertercodebank.vercel.app",
        klien: "Proyek Pribadi",
        peran: "Pengembang Web",
        tahun: "2026",
        tag: ["SKN / Kliring", "133 Bank Resmi", "Kamus Kustom", "Dapat Digunakan Offline"],
        ringkas: "Alat bantu konversi massal dari daftar nama bank di Excel menjadi sandi kliring 7 digit untuk mendukung kecepatan dan akurasi operasional kiriman uang SKN.",
        tantangan: "Setiap transaksi SKN mensyaratkan sandi bank 7 digit yang tepat. Ketika volume transaksi tinggi, pencarian manual satu per satu sangat menyita waktu dan rentan terhadap kesalahan ketik.",
        dilakukan: "Pengguna cukup menempelkan kolom nama bank dari Excel. Sistem mencocokkan setiap baris secara sejajar 1:1 dengan data master 133 bank resmi menjadi kode 7 digit murni. Hasilnya dapat langsung disalin sekaligus atau diunduh sebagai berkas TXT, lengkap dengan kamus singkatan kustom dan dukungan penggunaan offline.",
        hasil: "Proses persiapan sandi bank untuk transaksi SKN massal menjadi jauh lebih cepat, konsisten, dan siap dipakai kembali oleh tim operasional tanpa ketergantungan pada koneksi internet.",
        statistik: [
          { b: "133", t: "Bank resmi terdaftar dalam basis data master" },
          { b: "7", t: "Digit sandi bank murni sejajar 1:1" },
          { b: "Offline", t: "Dapat dijalankan tanpa koneksi internet" }
        ],
        bagian: [
          { t: "Basis data master 133 bank resmi", p: "Mandiri" },
          { t: "Pencocokan otomatis baris Excel secara 1:1", p: "Mandiri" },
          { t: "Kamus singkatan kustom & koreksi cepat", p: "Mandiri" },
          { t: "Fitur salin massal dan ekspor berkas TXT", p: "Mandiri" }
        ],
        pelajaran: "Alat sederhana yang menyelesaikan masalah operasional harian jauh lebih berdampak daripada aplikasi rumit dengan banyak fitur yang jarang dipakai."
      }
    ]
  },

  // ---------- Statistik Kredensial ----------
  statistik: [
    { nilai: "3+", label: "Tahun Pengalaman Perbankan", ket: "Magang Bakti Teller di BCA (2022–2025) dan kini bertugas di Back Office Bank Ina Perdana.", sumber: "BCA & Bank Ina Perdana" },
    { nilai: "9", label: "Kursus Data Analytics", ket: "Program Google Data Analytics Professional Certificate mencakup spreadsheet, SQL, Tableau, dan Python.", sumber: "Coursera × Google · Sep 2026" },
    { nilai: "3", label: "Kursus AI & SQL", ket: "Spesialisasi perancangan basis data dan analisis data SQL berbantuan ChatGPT dari Vanderbilt University.", sumber: "Coursera × Vanderbilt · Sep 2026" },
    { nilai: "15 JP", label: "Bootcamp Data Analyst", ket: "Pelatihan intensif BigQuery, Python (Colab), dan Power BI dengan predikat Intermediate.", sumber: "Karirnex · Sep 2026" }
  ],

  // ---------- Sertifikat ----------
  sertifikat: {
    eyebrow: "Sertifikasi & kredensial",
    judul: "Sertifikat yang {terverifikasi}",
    subjudul: "Klik gambar untuk memperbesar pratinjau. Seluruh sertifikat Coursera dilengkapi tautan verifikasi resmi; nomor peserta dan tanggal lahir pada sertifikat BCA telah disamarkan demi privasi.",
    kategori: [
      { id: "semua", label: "Semua" },
      { id: "google-ms", label: "Google & Microsoft" },
      { id: "vanderbilt", label: "AI & SQL" },
      { id: "bank-bootcamp", label: "Perbankan & Bootcamp" }
    ],
    daftar: [
      { kategori: "google-ms", judul: "Google Data Analytics Professional Certificate", penerbit: "Google · Coursera · 10 Sep 2026", ket: "Program profesional 9 kursus yang mencakup persiapan, pembersihan, analisis, dan visualisasi data menggunakan spreadsheet, SQL, Tableau, dan Python.", tautan: "https://coursera.org/verify/professional-cert/MWPDRGRMQJQ2", gambar: "assets/certs/01-google-data-analytics-professional-certificate.webp" },
      { kategori: "google-ms", judul: "Foundations: Data, Data, Everywhere", penerbit: "Google · Coursera · 8 Sep 2026", ket: "Pengantar ekosistem data analytics: peran analis, jenis data, serta alur kerja mulai dari perumusan masalah hingga penyampaian hasil.", tautan: "https://coursera.org/verify/UPVENP9WZSJF", gambar: "assets/certs/02-foundations-data-data-everywhere.webp" },
      { kategori: "google-ms", judul: "Ask Questions to Make Data-Driven Decisions", penerbit: "Google · Coursera · 8 Sep 2026", ket: "Teknik merumuskan pertanyaan bisnis yang tepat agar analisis data menghasilkan keputusan yang terukur dan relevan.", tautan: "https://coursera.org/verify/SHTX5HQMC8WD", gambar: "assets/certs/03-ask-questions-to-make-data-driven-decisions.webp" },
      { kategori: "google-ms", judul: "Prepare Data for Exploration", penerbit: "Google · Coursera · 8 Sep 2026", ket: "Identifikasi sumber serta struktur data, pemeriksaan kualitas dan bias, dan penyiapan dataset sebelum proses eksplorasi.", tautan: "https://coursera.org/verify/FBIVXH8YCLJD", gambar: "assets/certs/04-prepare-data-for-exploration.webp" },
      { kategori: "google-ms", judul: "Process Data from Dirty to Clean", penerbit: "Google · Coursera · 8 Sep 2026", ket: "Pembersihan data menggunakan spreadsheet dan SQL: menjaga integritas data, menangani duplikasi, serta memperbaiki inkonsistensi.", tautan: "https://coursera.org/verify/36KQ1VDZUP54", gambar: "assets/certs/05-process-data-from-dirty-to-clean.webp" },
      { kategori: "google-ms", judul: "Analyze Data to Answer Questions", penerbit: "Google · Coursera · 10 Sep 2026", ket: "Analisis data untuk menjawab pertanyaan bisnis melalui kalkulasi, pengelompokan, dan agregasi dengan spreadsheet dan SQL.", tautan: "https://coursera.org/verify/9GMQGFUD65DW", gambar: "assets/certs/06-analyze-data-to-answer-questions.webp" },
      { kategori: "google-ms", judul: "Share Data Through the Art of Visualization", penerbit: "Google · Coursera · 10 Sep 2026", ket: "Penyusunan visualisasi data dan dashboard interaktif yang komunikatif menggunakan Tableau beserta prinsip data storytelling.", tautan: "https://coursera.org/verify/91JCJMQGRX0X", gambar: "assets/certs/07-share-data-through-the-art-of-visualization.webp" },
      { kategori: "google-ms", judul: "Introduction to Data Analysis Using Python", penerbit: "Google · Coursera · 10 Sep 2026", ket: "Dasar pemrograman Python untuk analisis data: pengolahan tabel menggunakan pustaka pandas dan pengerjaan berbasis notebook.", tautan: "https://coursera.org/verify/6JZZK2GLCJDD", gambar: "assets/certs/08-introduction-to-data-analysis-using-python.webp" },
      { kategori: "google-ms", judul: "Google Data Analytics Capstone: Complete a Case Study", penerbit: "Google · Coursera · 10 Sep 2026", ket: "Studi kasus akhir yang menerapkan seluruh siklus analisis data, mulai dari perumusan pertanyaan hingga presentasi rekomendasi.", tautan: "https://coursera.org/verify/F0I9617QSIY0", gambar: "assets/certs/09-google-data-analytics-capstone-complete-a-case-s.webp" },
      { kategori: "google-ms", judul: "Advanced Data Analysis with Generative AI", penerbit: "Microsoft · Coursera · 18 Sep 2026", ket: "Pemanfaatan AI generatif dalam analisis data tingkat lanjut, mulai dari eksplorasi pertanyaan hingga penafsiran wawasan.", tautan: "https://coursera.org/verify/M8J2EK38C5JB", gambar: "assets/certs/10-advanced-data-analysis-with-generative-ai.webp" },
      { kategori: "vanderbilt", judul: "Generative AI SQL Database Specialist with ChatGPT", penerbit: "Vanderbilt University · Coursera · 11 Sep 2026", ket: "Integrasi AI generatif dengan basis data SQL: perancangan skema, penyusunan query dari bahasa alami, hingga optimasi kinerja.", tautan: "https://coursera.org/verify/specialization/R03MD9WCWVS1", gambar: "assets/certs/11-generative-ai-sql-database-specialist-with-chatg.webp" },
      { kategori: "vanderbilt", judul: "Generative AI Database Design & Management with ChatGPT", penerbit: "Vanderbilt University · Coursera · 11 Sep 2026", ket: "Perancangan dan pengelolaan arsitektur basis data secara terstruktur dengan dukungan ChatGPT.", tautan: "https://coursera.org/verify/GBT2R5LKLBIQ", gambar: "assets/certs/12-generative-ai-database-design-management-with-ch.webp" },
      { kategori: "vanderbilt", judul: "Chat with Your Data: Generative AI-Powered SQL Data Analysis", penerbit: "Vanderbilt University · Coursera · 11 Sep 2026", ket: "Pendekatan analisis data dengan bahasa sehari-hari yang diterjemahkan AI menjadi query SQL untuk diolah dan divisualisasikan.", tautan: "https://coursera.org/verify/Z963MMASTYHE", gambar: "assets/certs/13-chat-with-your-data-generative-ai-powered-sql-da.webp" },
      { kategori: "vanderbilt", judul: "Prompt Engineering for ChatGPT", penerbit: "Bagian dari Spesialisasi Vanderbilt · 11 Sep 2026", ket: "Teknik penyusunan prompt yang jelas, terstruktur, dan kontekstual agar keluaran AI lebih akurat dan relevan.", gambar: "assets/certs/11-generative-ai-sql-database-specialist-with-chatg.webp" },
      { kategori: "bank-bootcamp", judul: "Bootcamp Data Analyst (Predikat Intermediate)", penerbit: "Karirnex · PT Ebiz Karisma Internasional · Sep 2026", ket: "Program 15 jam pelajaran daring via Zoom mencakup pembersihan data, Google BigQuery, Python di Colab, dan dashboard Power BI dengan proyek akhir penjualan showroom mobil.", gambar: "assets/certs/15-bootcamp-data-analyst-predikat-intermediate.webp" },
      { kategori: "bank-bootcamp", judul: "Teller: Service Excellence", penerbit: "PT Bank Central Asia Tbk · Juni 2023", ket: "Program pemagangan kejuruan teller 2022–2023 dengan predikat kompeten dan fokus pada keunggulan layanan nasabah.", gambar: "assets/certs/16-teller-service-excellence.webp" },
      { kategori: "bank-bootcamp", judul: "Teller: Banking Solutions", penerbit: "PT Bank Central Asia Tbk · Juni 2024", ket: "Program pemagangan kejuruan teller 2023–2024 dengan predikat kompeten dan fokus pada pemberian solusi perbankan.", gambar: "assets/certs/17-teller-banking-solutions.webp" },
      { kategori: "bank-bootcamp", judul: "Teller: Customer Experience", penerbit: "PT Bank Central Asia Tbk · April 2025", ket: "Program pemagangan kejuruan teller 2024–2025 dengan predikat kompeten dan fokus pada pengalaman nasabah.", gambar: "assets/certs/18-teller-customer-experience.webp" },
      { kategori: "bank-bootcamp", judul: "Program Induction Bank Ina Perdana", penerbit: "PT Bank Ina Perdana Tbk · 27 Agustus 2025", ket: "Program orientasi karyawan baru untuk memahami nilai perusahaan, kepatuhan, dan prosedur operasional sejak awal.", gambar: "assets/certs/19-program-induction-bank-ina-perdana.webp" }
    ]
  },

  // ---------- Pelatihan Internal (E-Learning BCA) ----------
  pelatihan: {
    eyebrow: "Pelatihan internal",
    judul: "E-Learning {BCA}",
    subjudul: "Arsip 24 pelatihan internal kepatuhan, keamanan siber, manajemen risiko, dan operasional perbankan yang diselesaikan selama masa Magang Bakti.",
    daftar: [
      { judul: "Cybersecurity E-Booklet Quiz", penerbit: "BCA · Learning & Development · 23 Okt 2024", ket: "Evaluasi pemahaman mengenai ancaman keamanan siber dan kebiasaan kerja aman di lingkungan digital.", gambar: "assets/training/01-cybersecurity-e-booklet-quiz.webp", tahun: 2024, tanggal: "2024-10-23" },
      { judul: "Pelindungan Data Pribadi", penerbit: "BCA · Learning & Development · 23 Sep 2024", ket: "Prinsip dan kewajiban pelindungan data pribadi nasabah maupun karyawan sesuai ketentuan regulasi.", gambar: "assets/training/14-e-l-pelindungan-data-pribadi.webp", tahun: 2024, tanggal: "2024-09-23" },
      { judul: "Pelindungan Konsumen", penerbit: "BCA · Learning & Development · 5 Jul 2024", ket: "Standar pelindungan konsumen perbankan, termasuk transparansi informasi produk dan penanganan keluhan.", gambar: "assets/training/15-e-l-pelindungan-konsumen.webp", tahun: 2024, tanggal: "2024-07-05" },
      { judul: "Smart Solution", penerbit: "BCA · Learning & Development · 5 Jul 2024", ket: "Pendekatan penyelesaian kebutuhan dan kendala layanan nasabah secara cepat, akurat, dan empatik.", gambar: "assets/training/18-e-l-smart-solution.webp", tahun: 2024, tanggal: "2024-07-05" },
      { judul: "Berpaling dari Phishing", penerbit: "BCA · Learning & Development · 28 Mei 2024", ket: "Identifikasi dan pencegahan upaya phishing melalui email, pesan singkat, maupun tautan palsu.", gambar: "assets/training/08-e-l-berpaling-dari-phishing.webp", tahun: 2024, tanggal: "2024-05-28" },
      { judul: "Pengenalan Keselamatan dan Kesehatan Kerja (K3)", penerbit: "BCA · Learning & Development · 31 Jan 2024", ket: "Penerapan standar keselamatan dan kesehatan kerja di lingkungan operasional kantor.", gambar: "assets/training/17-e-l-pengenalan-keselamatan-dan-kesehatan-kerja-k.webp", tahun: 2024, tanggal: "2024-01-31" },
      { judul: "KPR, KKB, KSM, dan Kartu Kredit", penerbit: "BCA · Learning & Development · 18 Jan 2024", ket: "Pemahaman produk kredit konsumen perbankan yang dipelajari selama program Magang Bakti.", gambar: "assets/training/12-e-l-kpr-kkb-ksm-dan-kartu-kredit-magang-bakti.webp", tahun: 2024, tanggal: "2024-01-18" },
      { judul: "Manajemen Risiko", penerbit: "BCA · Learning & Development · 27 Sep 2023", ket: "Prinsip dasar identifikasi, penilaian, dan pengendalian risiko operasional di industri perbankan.", gambar: "assets/training/13-e-l-manajemen-risiko.webp", tahun: 2023, tanggal: "2023-09-27" },
      { judul: "SSRP 2023 – Banker's Knowledge", penerbit: "BCA · Learning & Development · 31 Agu 2023", ket: "Evaluasi kompetensi pengetahuan perbankan (banker's knowledge) tahun 2023.", gambar: "assets/training/23-ssrp-2023-banker-s-knowledge.webp", tahun: 2023, tanggal: "2023-08-31" },
      { judul: "Pengamanan Informasi (Mobile)", penerbit: "BCA · Learning & Development · 4 Jul 2023", ket: "Tata cara mengamankan informasi kerja pada perangkat bergerak.", gambar: "assets/training/16-e-l-pengamanan-informasi-mobile.webp", tahun: 2023, tanggal: "2023-07-04" },
      { judul: "Cyber Security for Social Media (Wajib 2023)", penerbit: "BCA · Learning & Development · 9 Mei 2023", ket: "Pelatihan wajib mengenai keamanan akun media sosial dan etika beraktivitas secara digital.", gambar: "assets/training/09-e-l-cyber-security-for-social-media-wajib-2023.webp", tahun: 2023, tanggal: "2023-05-09" },
      { judul: "Kebijakan Anti Korupsi & Pengendalian Gratifikasi (Wajib 2023)", penerbit: "BCA · Learning & Development · 9 Mei 2023", ket: "Pelatihan wajib terkait integritas kerja, kebijakan antikorupsi, dan pengendalian gratifikasi.", gambar: "assets/training/11-e-l-kebijakan-anti-korupsi-pengendalian-gratifik.webp", tahun: 2023, tanggal: "2023-05-09" },
      { judul: "Digital Xperience 2020", penerbit: "BCA · Learning & Development · 24 Mar 2023", ket: "Pemahaman ekosistem dan pengalaman layanan digital perbankan.", gambar: "assets/training/10-e-l-digital-xperience-2020.webp", tahun: 2023, tanggal: "2023-03-24" },
      { judul: "Keterampilan Teller Banking Solution", penerbit: "BCA · Learning & Development · 25 Jan 2023", ket: "Peningkatan keterampilan teller dalam memberikan solusi transaksi yang tepat dan sesuai prosedur.", gambar: "assets/training/22-keterampilan-teller-banking-solution.webp", tahun: 2023, tanggal: "2023-01-25" },
      { judul: "Uji Pemahaman APU-PPT Teller", penerbit: "BCA · Learning & Development · 25 Agu 2022", ket: "Uji kepatuhan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme bagi peran teller.", gambar: "assets/training/24-uji-pemahaman-apu-ppt-teller.webp", tahun: 2022, tanggal: "2022-08-25" },
      { judul: "SPPUR Penukaran Valas Pembawaan UKA 4", penerbit: "BCA · Learning & Development · 11 Agu 2022", ket: "Prosedur operasional penukaran valuta asing dan pembawaan uang kertas asing sesuai standar SPPUR v4.", gambar: "assets/training/21-e-l-sppur-penukaran-valas-pmbawaan-uka-4.webp", tahun: 2022, tanggal: "2022-08-11" },
      { judul: "SPPUR Pengelolaan Uang Tunai 4", penerbit: "BCA · Learning & Development · 5 Agu 2022", ket: "Standar pengelolaan dan verifikasi uang tunai pada layanan teller sesuai SPPUR v4.", gambar: "assets/training/20-e-l-sppur-pengelolaan-uang-tunai-4.webp", tahun: 2022, tanggal: "2022-08-05" },
      { judul: "SPPUR Pengelolaan Transfer Dana 4", penerbit: "BCA · Learning & Development · 3 Agu 2022", ket: "Prosedur pelaksanaan dan kontrol transfer dana sesuai ketentuan SPPUR v4.", gambar: "assets/training/19-e-l-sppur-pengelolaan-transfer-dana-4.webp", tahun: 2022, tanggal: "2022-08-03" },
      { judul: "Collaboration Tools with MS Teams", penerbit: "BCA · Learning & Development · 7 Jun 2022", ket: "Pemanfaatan Microsoft Teams untuk rapat daring, berbagi dokumen, dan kolaborasi tim.", gambar: "assets/training/05-e-l-collaboration-tools-with-ms-teams.webp", tahun: 2022, tanggal: "2022-06-07" },
      { judul: "APU-PPT V.2", penerbit: "BCA · Learning & Development · 22 Mei 2022", ket: "Ketentuan kepatuhan Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme versi 2.", gambar: "assets/training/04-e-l-apu-ppt-v-2.webp", tahun: 2022, tanggal: "2022-05-22" },
      { judul: "Anti Fraud Awareness (Mobile)", penerbit: "BCA · Learning & Development · 30 Apr 2022", ket: "Peningkatan kewaspadaan terhadap berbagai modus penipuan pada layanan perbankan mobile.", gambar: "assets/training/03-e-l-anti-fraud-awareness-mobile.webp", tahun: 2022, tanggal: "2022-04-30" },
      { judul: "Data Classification", penerbit: "BCA · Learning & Development · 30 Apr 2022", ket: "Klasifikasi tingkat kerahasiaan data dan pedoman penanganannya sesuai kebijakan perusahaan.", gambar: "assets/training/06-e-l-data-classification.webp", tahun: 2022, tanggal: "2022-04-30" },
      { judul: "Employer Branding & EVP", penerbit: "BCA · Learning & Development · 30 Apr 2022", ket: "Pengenalan nilai yang ditawarkan perusahaan kepada karyawan serta pembentukan citra positif di lingkungan kerja.", gambar: "assets/training/02-e-l-employer-branding-evp.webp", tahun: 2022, tanggal: "2022-04-30" },
      { judul: "Handling Objection – Bancassurance", penerbit: "BCA · Learning & Development · 29 Apr 2022", ket: "Teknik komunikasi dalam menjawab keberatan nasabah terkait penawaran produk bancassurance.", gambar: "assets/training/07-e-l-handling-objection-bancassurance.webp", tahun: 2022, tanggal: "2022-04-29" }
    ]
  },

  // ---------- Tentang Saya ----------
  tentang: {
    eyebrow: "Tentang saya",
    judul: "Dari {meja teller} ke {dunia teknologi}",
    paragraf: [
      "Perjalanan karier saya berawal di meja teller melalui program Magang Bakti di BCA (2022–2025). Pengalaman tersebut membentuk disiplin, ketelitian, serta kepekaan terhadap pelayanan nasabah. Saat ini saya berkarya di PT Bank Ina Perdana Tbk pada divisi Back Office yang menangani operasional perbankan dan general affair.",
      "Sembari menempuh pendidikan Sistem Informasi di Universitas Terbuka, saya mendalami bidang yang dapat meningkatkan efisiensi cara kerja: data analytics, SQL, generative AI, serta front-end development—melalui sertifikasi terstruktur dan proyek mandiri.",
      "Dua proyek unggulan saya, Kalkulator BMI dan Konverter Kode Bank, merepresentasikan cara berpikir yang saya pegang: berangkat dari masalah nyata, lalu menghadirkan solusi web yang ringan, rapi, dan langsung dapat digunakan."
    ],
    pengalaman: [
      { peran: "Back Office Banking & General Affair", tempat: "PT Bank Ina Perdana Tbk", periode: "2026 – Kini" },
      { peran: "Teller (Kontrak)", tempat: "PT Bank Ina Perdana Tbk", periode: "2025 · Mutasi Internal" },
      { peran: "Teller (Magang Bakti)", tempat: "PT Bank Central Asia Tbk", periode: "2022 – 2025" },
      { peran: "Mahasiswa S1 Sistem Informasi", tempat: "Universitas Terbuka", periode: "2023 – Kini" },
      { peran: "Teknik Kendaraan Ringan", tempat: "SMK Tunas Teknologi", periode: "2017 – 2020" }
    ],
    diLuar: {
      judul: "Mythical Immortal bersama Gloo",
      meta: "Mobile Legends · Season 40 · Maret–Juni 2026",
      ket: "Di luar pekerjaan dan perkuliahan, saya menikmati gim kompetitif sebagai ruang melatih pengambilan keputusan cepat dan konsistensi strategi. Pada Season 40, saya berhasil mencapai peringkat Mythical Immortal dengan Gloo sebagai hero andalan.",
      gambar: "assets/life/mlbb-immortal-gloo.webp",
      statistik: [
        { b: "74,7%", t: "Win Rate Gloo" },
        { b: "83", t: "Match · 14 MVP" },
        { b: "59,7%", t: "Total WR (407 Match)" }
      ]
    }
  },

  // ---------- Cara Kerja ----------
  cara: {
    eyebrow: "Cara saya bekerja",
    judul: "Prinsip di balik {setiap solusi}",
    daftar: [
      {
        ikon: "shield",
        judul: "Presisi Tinggi & Kepatuhan Operasional",
        sub: "High-Precision & Risk-Aware",
        ket: "Pengalaman back office—mulai dari kliring, remitansi luar negeri, hingga rekonsiliasi pajak—melatih saya bekerja dengan toleransi kesalahan yang sangat rendah. Baik saat memverifikasi dokumen maupun menulis kode, setiap detail saya pastikan valid dan sesuai prosedur sebelum dirilis."
      },
      {
        ikon: "chart",
        judul: "Pemecahan Masalah Berbasis Data & Efisiensi",
        sub: "Data-Driven & System-Oriented",
        ket: "Dengan latar belakang Sistem Informasi, saya selalu melihat peluang penyederhanaan alur kerja. Tidak hanya menjalankan tugas rutin, saya merancang alat bantu—seperti prototipe pelacakan insentif berbasis web untuk memantau performa cabang secara lebih terukur."
      },
      {
        ikon: "zap",
        judul: "Adaptif & Cepat Mengeksekusi Solusi Digital",
        sub: "Agile & Fast Execution",
        ket: "Rotasi kerja di berbagai cabang perbankan membentuk kemampuan adaptasi yang cepat. Pola pikir tersebut saya bawa ke pengembangan produk digital: menggabungkan pemahaman bisnis, teknologi web modern, dan AI prompting untuk mengubah ide menjadi aplikasi siap pakai."
      }
    ]
  },

  // ---------- Ajakan (CTA) ----------
  kontak: {
    judul: "Punya proyek {web, data}, atau AI?",
    ket: "Terbuka untuk diskusi proyek, kolaborasi, maupun peluang karier. Silakan hubungi saya melalui email atau WhatsApp.",
    tombolEmail: "Kirim Email",
    tombolSalin: "Salin Alamat",
    tombolWa: "WhatsApp"
  }
};
