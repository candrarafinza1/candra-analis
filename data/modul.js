/* Kurikulum belajar Candra Analis — disusun tim Sari (Konten Edukasi),
   diperiksa tim Hana (Syariah & Kepatuhan).
   Setiap pelajaran: id, judul, ringkas, kuis, isi (HTML).
   Waktu baca tidak ditulis tangan: dihitung dari jumlah kata isi (assets/app.js, menitBaca).
   kuis (tim Laras, bahasa ditinjau Sari, soal syariah ditinjau Hana): 3 soal,
   tiap soal { soal, pilihan[3], benar = indeks pilihan yang benar, jelas = penjelasan singkat }. */
window.MODUL = [
  {
    id: "apa-itu-saham",
    judul: "Apa itu saham?",
    ringkas: "Saham sebagai bukti kepemilikan perusahaan, dan dua cara saham memberi hasil.",
    kuis: [
      {
        "soal": "Apa arti memegang saham sebuah perusahaan?",
        "pilihan": [
          "Meminjamkan uang ke perusahaan dengan bunga tetap",
          "Ikut memiliki sebagian kecil perusahaan",
          "Menjadi karyawan perusahaan itu"
        ],
        "benar": 1,
        "jelas": "Saham adalah bukti bahwa Anda ikut memiliki sebagian kecil perusahaan.",
        "sumberFrasa": ["Saham adalah bukti bahwa Anda ikut memiliki sebagian kecil perusahaan"]
      },
      {
        "soal": "Dua cara saham bisa memberi hasil adalah…",
        "pilihan": [
          "Kenaikan harga (capital gain) dan dividen",
          "Bunga bulanan dan bonus tahunan",
          "Gaji dan tunjangan"
        ],
        "benar": 0,
        "jelas": "Hasil saham datang dari selisih harga jual dengan harga beli, dan dari dividen bila dibagikan. Keduanya tidak dijamin.",
        "sumberBagian": "Dua cara saham memberi hasil"
      },
      {
        "soal": "Uang seperti apa yang sebaiknya dipakai untuk membeli saham?",
        "pilihan": [
          "Uang belanja bulan depan",
          "Uang pinjaman",
          "Uang yang tidak Anda butuhkan dalam waktu dekat"
        ],
        "benar": 2,
        "jelas": "Harga saham bisa turun. Pakai uang yang bisa Anda tahan untuk jangka panjang.",
        "sumberFrasa": ["gunakan uang yang tidak Anda butuhkan dalam waktu dekat"]
      },
      {
        "soal": "Apa yang bisa terjadi bila bursa menghentikan perdagangan sebuah saham (suspensi)?",
        "pilihan": [
          "Saham itu otomatis menjadi milik bursa",
          "Untuk sementara saham itu tidak bisa dijual",
          "Dividennya pasti dibagikan dua kali"
        ],
        "benar": 1,
        "jelas": "Saat suspensi, saham untuk sementara tidak bisa diperdagangkan, jadi Anda belum bisa menjualnya.",
        "sumberFrasa": ["dihentikan perdagangannya (suspensi)","untuk sementara tidak bisa dijual"]
      },
      {
        "soal": "Di Indonesia, di mana saham emiten diperdagangkan, dan siapa yang mengawasinya?",
        "pilihan": [
          "Di bank tempat Anda menabung, diawasi kantor perusahaan itu",
          "Di Bursa Efek Indonesia (BEI), diawasi Otoritas Jasa Keuangan (OJK)",
          "Di grup percakapan investor, tanpa pengawas"
        ],
        "benar": 1,
        "jelas": "Saham emiten diperdagangkan di Bursa Efek Indonesia (BEI) dan diawasi Otoritas Jasa Keuangan (OJK).",
        "sumberFrasa": ["diperdagangkan di Bursa Efek Indonesia (BEI) dan diawasi Otoritas Jasa Keuangan (OJK)"]
      }
    ],
    isi: `
      <p>Saham adalah bukti bahwa Anda ikut memiliki sebagian kecil perusahaan. Kalau sebuah perusahaan punya satu miliar lembar saham dan Anda memegang seribu lembar, Anda pemilik satu per sejuta perusahaan itu.</p>
      <p>Perusahaan yang sahamnya bisa dibeli masyarakat disebut <strong>emiten</strong> atau perusahaan terbuka. Di Indonesia, saham diperdagangkan di Bursa Efek Indonesia (BEI) dan diawasi Otoritas Jasa Keuangan (OJK).</p>

      <h2>Dua cara saham memberi hasil</h2>
      <ul>
        <li><strong>Kenaikan harga (capital gain).</strong> Anda membeli di harga Rp1.000, lalu menjualnya saat harga Rp1.300. Selisih Rp300 per lembar adalah keuntungan Anda.</li>
        <li><strong>Dividen.</strong> Bagian laba perusahaan yang dibagikan kepada pemegang saham. Tidak semua perusahaan membagikan dividen setiap tahun.</li>
      </ul>

      <h2>Risikonya juga nyata</h2>
      <ul>
        <li><strong>Harga bisa turun</strong> di bawah harga beli Anda (capital loss).</li>
        <li><strong>Dividen bisa tidak dibagikan</strong> kalau perusahaan merugi atau memilih menahan laba.</li>
        <li><strong>Saham bisa dihentikan perdagangannya</strong> (suspensi) oleh bursa, sehingga untuk sementara tidak bisa dijual.</li>
      </ul>
      <div class="kotak-penting">Pegangan pertama: gunakan uang yang tidak Anda butuhkan dalam waktu dekat. Saham cocok untuk tujuan jangka panjang, bukan untuk uang belanja bulan depan.</div>
    `
  },
  {
    id: "saham-syariah",
    judul: "Saham syariah dan Daftar Efek Syariah",
    ringkas: "Bagaimana sebuah saham dinyatakan syariah, siapa yang menetapkan, dan seberapa sering daftarnya diperbarui.",
    kuis: [
      {
        "soal": "Siapa yang menetapkan Daftar Efek Syariah (DES)?",
        "pilihan": [
          "OJK (Otoritas Jasa Keuangan)",
          "Perusahaan sekuritas",
          "Emitennya sendiri"
        ],
        "benar": 0,
        "jelas": "DES ditetapkan oleh OJK. Masuk DES berarti lolos kriteria syariah, bukan berarti saham itu disarankan untuk dibeli.",
        "sumberFrasa": ["daftarnya ditetapkan oleh OJK dalam Daftar Efek Syariah (DES)"]
      },
      {
        "soal": "Berapa batas utang berbasis bunga dibanding total aset agar saham bisa masuk DES?",
        "pilihan": [
          "Tidak lebih dari 10%",
          "Tidak lebih dari 45%",
          "Tidak ada batas"
        ],
        "benar": 1,
        "jelas": "Utang berbasis bunga tidak boleh lebih dari 45% total aset. Angka 10% adalah batas pendapatan tidak halal.",
        "sumberFrasa": ["Utang berbasis bunga tidak lebih dari 45% dari total aset"]
      },
      {
        "soal": "Seberapa sering DES diperbarui secara berkala?",
        "pilihan": [
          "Setiap hari bursa",
          "Sekali dalam lima tahun",
          "Dua kali setahun, berlaku 1 Juni dan 1 Desember"
        ],
        "benar": 2,
        "jelas": "DES terbit akhir Mei dan akhir November. Karena itu status syariah sebuah saham bisa berubah.",
        "sumberFrasa": ["pada akhir Mei dan akhir November, berlaku efektif 1 Juni dan 1 Desember"]
      },
      {
        "soal": "Apa beda ISSI dan JII?",
        "pilihan": [
          "ISSI berisi 30 saham syariah paling likuid, JII berisi seluruh saham syariah",
          "ISSI berisi seluruh saham syariah di BEI, JII berisi 30 saham syariah paling likuid",
          "Keduanya berisi saham yang disarankan untuk dibeli"
        ],
        "benar": 1,
        "jelas": "ISSI mencakup seluruh saham syariah di BEI, sedangkan JII hanya 30 saham syariah paling likuid (JII70: 70 saham). Masuk indeks bukan berarti saham itu disarankan untuk dibeli.",
        "sumberFrasa": ["seluruh saham syariah di BEI","30 saham syariah paling likuid","70 saham syariah paling likuid"]
      },
      {
        "soal": "Selain memilih saham syariah, bagaimana agar cara bertransaksinya juga syariah?",
        "pilihan": [
          "Memakai pinjaman berbunga (margin) agar bisa membeli lebih banyak",
          "Sering melakukan short selling",
          "Memakai sekuritas yang menyediakan Sharia Online Trading System (SOTS)"
        ],
        "benar": 2,
        "jelas": "SOTS dirancang mengikuti fatwa DSN-MUI, antara lain tidak memakai pembiayaan berbunga (margin) dan tidak melayani transaksi short selling.",
        "sumberFrasa": ["Sharia Online Trading System (SOTS)","fatwa DSN-MUI","tidak memakai pembiayaan berbunga (margin)","tidak melayani transaksi short selling"]
      }
    ],
    isi: `
      <p>Saham syariah adalah saham emiten yang kegiatan usaha dan keuangannya memenuhi prinsip syariah di pasar modal. Di Indonesia, daftarnya ditetapkan oleh OJK dalam <strong>Daftar Efek Syariah (DES)</strong>.</p>

      <h2>Kriteria utama</h2>
      <p>Secara garis besar, sebuah saham masuk DES bila:</p>
      <ul>
        <li><strong>Kegiatan usahanya tidak bertentangan dengan prinsip syariah</strong>, misalnya bukan perjudian, bukan jasa keuangan ribawi, dan bukan produsen atau penjual barang haram.</li>
        <li><strong>Utang berbasis bunga tidak lebih dari 45%</strong> dari total aset.</li>
        <li><strong>Pendapatan tidak halal</strong> (termasuk bunga) <strong>tidak lebih dari 10%</strong> dari total pendapatan.</li>
      </ul>

      <h2>Diperbarui dua kali setahun</h2>
      <p>OJK menerbitkan DES secara berkala pada akhir Mei dan akhir November, berlaku efektif 1 Juni dan 1 Desember. Di antara jadwal itu, OJK juga bisa menambahkan saham baru secara insidentil, misalnya emiten yang baru mencatatkan saham.</p>
      <div class="kotak-penting">Artinya status syariah bisa berubah. Saham yang hari ini syariah bisa keluar dari daftar periode berikutnya. Radar Risiko Candra Analis memberi tanda merah pada emiten dalam data kami yang tidak ada di daftar periode terbaru. Radar tidak tahu saham apa yang Anda pegang, jadi periksa sendiri saham Anda setiap daftar baru terbit.</div>

      <h2>Indeks saham syariah</h2>
      <ul>
        <li><strong>ISSI</strong> (Indeks Saham Syariah Indonesia): seluruh saham syariah di BEI.</li>
        <li><strong>JII</strong> (Jakarta Islamic Index): 30 saham syariah paling likuid.</li>
        <li><strong>JII70</strong>: 70 saham syariah paling likuid.</li>
      </ul>

      <h2>Cara bertransaksi yang syariah</h2>
      <p>Selain memilih sahamnya, cara transaksinya juga perlu diperhatikan. Gunakan sekuritas yang menyediakan <strong>Sharia Online Trading System (SOTS)</strong>. Sistem ini dirancang mengikuti fatwa DSN-MUI, antara lain tidak memakai pembiayaan berbunga (margin) dan tidak melayani transaksi short selling.</p>

      <h2>Zakat saham</h2>
      <p>Saham termasuk harta yang bisa terkena zakat. Ada dua rujukan resmi yang bisa dibaca pemula.</p>
      <p><strong>1. Ijtima Ulama Komisi Fatwa MUI ke-7 (9–11 November 2021)</strong></p>
      <ul>
        <li>Yang wajib mengeluarkan zakat saham adalah <strong>pemegang saham</strong>. Syaratnya: pemiliknya muslim, kepemilikannya penuh, nilainya mencapai nisab, dan sudah dimiliki satu tahun (haul) menurut kalender hijriah.</li>
        <li>Pemegang saham boleh mewakilkan pembayarannya kepada perusahaan. Bila perusahaan sudah mengeluarkan zakatnya, kewajiban pemegang saham dianggap gugur.</li>
        <li>Cara menghitungnya bergantung pada tujuan memiliki saham:
          <ul class="butir-huruf">
            <li><strong>a. Saham yang diperjualbelikan</strong> mengikuti zakat perdagangan dan dihitung dari nilai pasar saham saat haul.</li>
            <li><strong>b. Saham yang disimpan sebagai investasi jangka panjang</strong> di perusahaan industri atau jasa dihitung dari keuntungan bersih saham, dengan nisab dan kadar mengikuti zakat emas.</li>
          </ul>
        </li>
      </ul>
      <p><strong>2. Peraturan Menteri Agama Nomor 52 Tahun 2014</strong></p>
      <ul>
        <li>Peraturan ini memakai istilah "surat berharga". Pasal 9: zakat surat berharga wajib bila kepemilikannya mencapai nisab senilai <strong>85 gram emas</strong>, dengan kadar <strong>2,5%</strong> dari nilai surat berharga yang dimiliki.</li>
        <li>Pasal 10: zakat ditunaikan setelah mencapai haul dan dibayarkan melalui amil zakat resmi.</li>
      </ul>
      <p>Pola hitungannya (bukan angka sungguhan): bila nilai yang dihitung sudah sama dengan atau lebih dari harga 85 gram emas saat haul, zakatnya 2,5% × nilai itu. Harga emas berubah setiap hari, jadi nilai nisab dalam rupiah juga berubah.</p>
      <p><em>Sumber: MUI, "Hukum Zakat Saham dan Cara Menunaikannya", hasil Ijtima Ulama Komisi Fatwa MUI ke-7, di situs mui.or.id; IDX Channel, "Ijtima Ulama VII MUI di 2021", di situs idxchannel.com (tahun penyelenggaraan); Peraturan Menteri Agama Nomor 52 Tahun 2014 Pasal 1 angka 9, Pasal 9, dan Pasal 10 (ditetapkan 27 Nov 2014), di situs peraturan.go.id. Perubahan PMA 69/2015 (tabel zakat ternak) dan PMA 31/2019 (zakat pendapatan) yang kami baca tidak mengubah pasal-pasal ini.</em></p>
      <div class="kotak-penting">Sisi syariah (Hana): Candra Analis tidak menghitung zakat pribadi Anda dan tidak menentukan cara mana yang berlaku untuk saham Anda. Untuk keadaan Anda sendiri, tanyakan ke BAZNAS atau lembaga amil zakat resmi.</div>
    `
  },
  {
    id: "buka-rekening",
    judul: "Membuka rekening saham",
    ringkas: "Rekening efek, RDN, dan cara memastikan sekuritas Anda resmi.",
    kuis: [
      {
        "soal": "Di mana uang transaksi saham Anda disimpan?",
        "pilihan": [
          "Di Rekening Dana Nasabah (RDN) atas nama Anda",
          "Di rekening pribadi pegawai sekuritas",
          "Di rekening perusahaan yang sahamnya Anda beli"
        ],
        "benar": 0,
        "jelas": "RDN adalah rekening bank atas nama Anda sendiri. Uang tidak masuk ke rekening sekuritas.",
        "sumberFrasa": ["rekening bank atas nama Anda untuk menampung uang transaksi"]
      },
      {
        "soal": "Layanan apa yang dipakai untuk memastikan saham benar-benar tercatat atas nama Anda?",
        "pilihan": [
          "Grup percakapan investor",
          "AKSes KSEI",
          "Kolom komentar media sosial"
        ],
        "benar": 1,
        "jelas": "Lewat AKSes KSEI Anda bisa memantau sendiri kepemilikan saham Anda.",
        "sumberFrasa": ["memantau kepemilikan saham Anda sendiri lewat layanan AKSes KSEI"]
      },
      {
        "soal": "Seseorang menawarkan untuk “mengelolakan” uang Anda lewat rekening pribadinya. Sikap yang tepat?",
        "pilihan": [
          "Setuju bila dijanjikan untung tetap",
          "Setor sedikit dulu untuk mencoba",
          "Tolak, karena itu bukan cara kerja pasar modal yang resmi"
        ],
        "benar": 2,
        "jelas": "Jangan menitipkan uang ke rekening pribadi seseorang. Transaksi resmi selalu lewat RDN atas nama Anda.",
        "sumberFrasa": ["Jangan pernah menitipkan uang ke rekening pribadi seseorang"]
      },
      {
        "soal": "Apa itu SID (Single Investor Identification)?",
        "pilihan": [
          "Nomor rekening bank pribadi Anda",
          "Kode saham pertama yang Anda beli",
          "Nomor identitas tunggal Anda sebagai investor di pasar modal Indonesia"
        ],
        "benar": 2,
        "jelas": "SID adalah nomor identitas tunggal Anda sebagai investor di pasar modal Indonesia, didapat bersama rekening efek dan RDN.",
        "sumberFrasa": ["nomor identitas tunggal Anda sebagai investor di pasar modal Indonesia"]
      },
      {
        "soal": "Bagaimana memastikan perusahaan sekuritas pilihan Anda resmi?",
        "pilihan": [
          "Cek namanya di situs resmi OJK atau daftar anggota bursa di situs BEI",
          "Lihat jumlah pengikut akun media sosialnya",
          "Percaya bila iklannya menjanjikan untung tetap"
        ],
        "benar": 0,
        "jelas": "Sekuritas resmi berizin OJK dan menjadi anggota BEI. Cek nama sekuritas di situs resmi OJK atau daftar anggota bursa di situs BEI.",
        "sumberFrasa": ["Cek nama sekuritas di situs resmi OJK atau daftar anggota bursa di situs BEI","berizin OJK dan menjadi anggota BEI"]
      }
    ],
    isi: `
      <p>Untuk membeli saham, Anda membuka rekening di <strong>perusahaan sekuritas</strong> (perantara pedagang efek) yang berizin OJK dan menjadi anggota BEI. Sekarang prosesnya bisa sepenuhnya daring lewat aplikasi.</p>

      <h2>Tiga hal yang Anda dapatkan</h2>
      <ul>
        <li><strong>Rekening efek</strong>: tempat saham Anda dicatat.</li>
        <li><strong>Rekening Dana Nasabah (RDN)</strong>: rekening bank atas nama Anda untuk menampung uang transaksi. Uang Anda tidak masuk ke rekening sekuritas.</li>
        <li><strong>SID</strong> (Single Investor Identification): nomor identitas tunggal Anda sebagai investor di pasar modal Indonesia.</li>
      </ul>

      <h2>Yang biasanya diminta</h2>
      <ul>
        <li>KTP dan NPWP (NPWP bisa menyusul di beberapa sekuritas).</li>
        <li>Rekening bank atas nama sendiri.</li>
        <li>Swafoto dan tanda tangan digital.</li>
      </ul>

      <h2>Pastikan resmi</h2>
      <ol>
        <li>Cek nama sekuritas di situs resmi OJK atau daftar anggota bursa di situs BEI.</li>
        <li>Pilih yang menyediakan fitur transaksi syariah (SOTS) bila Anda ingin bertransaksi sesuai syariah.</li>
        <li>Jangan pernah menitipkan uang ke rekening pribadi seseorang dengan janji "dikelolakan". Itu bukan cara kerja pasar modal yang resmi.</li>
      </ol>
      <div class="kotak-penting">Setelah rekening aktif, Anda bisa memantau kepemilikan saham Anda sendiri lewat layanan AKSes KSEI. Ini cara memastikan saham benar-benar tercatat atas nama Anda.</div>
    `
  },
  {
    id: "lot-dan-transaksi",
    judul: "Lot, harga, dan biaya transaksi",
    ringkas: "Cara menghitung modal per lot dan biaya transaksi, serta arti T+2 dan fraksi harga.",
    kuis: [
      {
        "soal": "Satu lot saham di BEI sama dengan berapa lembar?",
        "pilihan": [
          "10 lembar",
          "100 lembar",
          "1.000 lembar"
        ],
        "benar": 1,
        "jelas": "Satu lot = 100 lembar saham.",
        "sumberFrasa": ["Satu lot sama dengan 100 lembar saham"]
      },
      {
        "soal": "Harga saham Rp500 per lembar. Berapa modal untuk membeli 3 lot, belum termasuk biaya?",
        "pilihan": [
          "Rp150.000",
          "Rp1.500",
          "Rp15.000"
        ],
        "benar": 0,
        "jelas": "Rp500 × 100 lembar × 3 lot = Rp150.000.",
        "sumberFrasa": ["Modal = harga per lembar × 100 × jumlah lot"]
      },
      {
        "soal": "Apa arti T+2?",
        "pilihan": [
          "Harga boleh naik dua kali sehari",
          "Biaya transaksi dua persen",
          "Transaksi diselesaikan dua hari bursa setelah transaksi"
        ],
        "benar": 2,
        "jelas": "Pada T+2 uang benar-benar berpindah dan saham tercatat di rekening efek Anda.",
        "sumberFrasa": ["Transaksi di pasar reguler diselesaikan dua hari bursa setelah transaksi (T+2)","uang benar-benar berpindah dan saham tercatat di rekening efek Anda"]
      },
      {
        "soal": "Mengapa harga yang Anda masukkan di aplikasi kadang disesuaikan otomatis?",
        "pilihan": [
          "Harga saham bergerak per langkah tertentu yang disebut fraksi harga",
          "Sekuritas boleh mengubah harga sesuka hati",
          "Harga saham selalu dibulatkan ke ribuan rupiah"
        ],
        "benar": 0,
        "jelas": "Harga saham tidak bergerak per rupiah, melainkan per fraksi harga. Besarnya fraksi bergantung pada rentang harga saham.",
        "sumberFrasa": ["fraksi harga","Besarnya fraksi bergantung pada rentang harga saham","otomatis menyesuaikan harga yang Anda masukkan"]
      },
      {
        "soal": "Mengapa sering keluar-masuk saham justru bisa menggerus hasil?",
        "pilihan": [
          "Karena setiap kali membeli atau menjual ada biaya, jadi harga harus naik melebihi total biaya dulu",
          "Karena saham hanya boleh dijual sekali setahun",
          "Karena harga saham selalu turun setelah dibeli"
        ],
        "benar": 0,
        "jelas": "Setiap kali membeli atau menjual, sekuritas mengenakan biaya. Karena ada biaya di kedua sisi, harga harus naik melebihi total biaya dulu sebelum Anda benar-benar untung.",
        "sumberFrasa": ["Setiap kali membeli atau menjual, sekuritas mengenakan biaya","Karena ada biaya di kedua sisi, harga harus naik melebihi total biaya dulu","sering keluar-masuk saham justru menggerus hasil"]
      }
    ],
    isi: `
      <p>Saham di BEI dibeli dalam satuan <strong>lot</strong>. Satu lot sama dengan <strong>100 lembar</strong> saham.</p>

      <h2>Menghitung modal</h2>
      <div class="kotak-rumus">Modal = harga per lembar × 100 × jumlah lot</div>
      <p>Contoh: harga saham Rp1.250. Untuk membeli 2 lot:</p>
      <div class="kotak-rumus">Rp1.250 × 100 × 2 = Rp250.000 (belum termasuk biaya)</div>

      <h2>Biaya transaksi</h2>
      <p>Setiap kali membeli atau menjual, sekuritas mengenakan biaya (fee). Besarnya berbeda-beda per sekuritas, jadi baca tabel biaya di aplikasi Anda. Biaya jual biasanya sedikit lebih tinggi daripada biaya beli karena ada pajak penjualan saham.</p>
      <p>Karena ada biaya di kedua sisi, harga harus naik melebihi total biaya dulu sebelum Anda benar-benar untung. Ini salah satu alasan sering keluar-masuk saham justru menggerus hasil.</p>

      <h2>Penyelesaian transaksi</h2>
      <p>Transaksi di pasar reguler diselesaikan dua hari bursa setelah transaksi (T+2). Saat itulah uang benar-benar berpindah dan saham tercatat di rekening efek Anda.</p>

      <h2>Harga bergerak per fraksi</h2>
      <p>Harga saham tidak bergerak per rupiah, melainkan per langkah tertentu yang disebut fraksi harga. Besarnya fraksi bergantung pada rentang harga saham. Aplikasi sekuritas akan otomatis menyesuaikan harga yang Anda masukkan.</p>
    `
  },
  {
    id: "laporan-keuangan",
    judul: "Membaca laporan keuangan",
    ringkas: "Tujuh angka yang paling sering dipakai untuk menilai kesehatan dan harga sebuah saham.",
    kuis: [
      {
        "soal": "Rumus ROE adalah…",
        "pilihan": [
          "Total liabilitas ÷ total ekuitas",
          "Laba bersih ÷ total ekuitas × 100%",
          "Harga saham ÷ EPS"
        ],
        "benar": 1,
        "jelas": "ROE mengukur seberapa efisien perusahaan menghasilkan laba dari modal pemegang saham (ekuitas). Rumus lain di pilihan adalah DER dan PER.",
        "sumberFrasa": ["ROE = laba bersih ÷ total ekuitas × 100%"]
      },
      {
        "soal": "DER yang tinggi berarti…",
        "pilihan": [
          "Kewajiban (liabilitas) perusahaan besar dibanding modal sendiri",
          "Laba perusahaan pasti besar",
          "Dividen pasti dibagikan"
        ],
        "benar": 0,
        "jelas": "DER = total liabilitas ÷ ekuitas. Makin tinggi DER, makin berat beban perusahaan saat kondisi sulit.",
        "sumberFrasa": ["seberapa besar utang dibanding modal sendiri","Makin tinggi, makin berat beban perusahaan saat kondisi sulit","DER = total liabilitas ÷ total ekuitas"]
      },
      {
        "soal": "Apakah PER yang rendah selalu berarti sahamnya murah?",
        "pilihan": [
          "Ya, selalu",
          "Ya, asalkan pendapatannya naik",
          "Belum tentu, bisa juga pasar khawatir labanya akan turun"
        ],
        "benar": 2,
        "jelas": "Satu angka tidak pernah cukup. Bandingkan dengan tahun-tahun sebelumnya dan dengan perusahaan sejenis.",
        "sumberFrasa": ["bisa juga berarti pasar khawatir labanya akan turun","Bandingkan dengan tahun-tahun sebelumnya dan dengan perusahaan sejenis"]
      },
      {
        "soal": "Bagaimana cara menghitung dividend yield?",
        "pilihan": [
          "Laba bersih ÷ total ekuitas × 100%",
          "Dividen per saham ÷ harga saham × 100%",
          "Harga saham ÷ EPS"
        ],
        "benar": 1,
        "jelas": "Dividend yield membandingkan dividen setahun dengan harga saham sekarang: dividen per saham ÷ harga saham × 100%.",
        "sumberFrasa": ["Dividend yield = dividen per saham ÷ harga saham × 100%"]
      },
      {
        "soal": "Apa itu EPS (laba per saham)?",
        "pilihan": [
          "Total penjualan perusahaan dalam setahun",
          "Laba bersih dibagi jumlah saham beredar",
          "Harga saham dibagi total ekuitas"
        ],
        "benar": 1,
        "jelas": "EPS adalah laba bersih dibagi jumlah saham beredar. EPS dipakai untuk menghitung PER: harga saham ÷ EPS.",
        "sumberFrasa": ["laba bersih dibagi jumlah saham beredar","PER = harga saham ÷ EPS"]
      }
    ],
    isi: `
      <p>Laporan keuangan emiten terbit setiap kuartal dan bisa diunduh gratis dari situs BEI. Anda tidak perlu membaca semuanya. Mulailah dari angka-angka ini.</p>

      <h2>Kesehatan usaha</h2>
      <ul>
        <li><strong>Pendapatan</strong>: total penjualan. Apakah tumbuh dari tahun ke tahun?</li>
        <li><strong>Laba bersih</strong>: sisa setelah semua biaya dan pajak. Inilah sumber dividen.</li>
        <li><strong>ROE</strong> (Return on Equity): seberapa efisien perusahaan menghasilkan laba dari modal pemiliknya.</li>
      </ul>
      <div class="kotak-rumus">ROE = laba bersih ÷ total ekuitas × 100%</div>
      <ul>
        <li><strong>DER</strong> (Debt to Equity Ratio): seberapa besar utang dibanding modal sendiri. Makin tinggi, makin berat beban perusahaan saat kondisi sulit.</li>
      </ul>
      <div class="kotak-rumus">DER = total liabilitas ÷ total ekuitas</div>

      <h2>Harga dibanding laba dan dividen</h2>
      <ul>
        <li><strong>EPS</strong> (laba per saham): laba bersih dibagi jumlah saham beredar.</li>
        <li><strong>PER</strong> (Price to Earnings Ratio): berapa kali laba per saham yang Anda bayar.</li>
      </ul>
      <div class="kotak-rumus">PER = harga saham ÷ EPS</div>
      <ul>
        <li><strong>Dividend yield</strong>: dividen setahun dibanding harga saham sekarang.</li>
      </ul>
      <div class="kotak-rumus">Dividend yield = dividen per saham ÷ harga saham × 100%</div>

      <div class="kotak-penting">Satu angka saja tidak pernah cukup. PER rendah bisa berarti harga saham rendah dibanding labanya, bisa juga berarti pasar khawatir labanya akan turun. Bandingkan dengan tahun-tahun sebelumnya dan dengan perusahaan sejenis.</div>
    `
  },
  {
    id: "mengelola-risiko",
    judul: "Mengelola risiko",
    ringkas: "Kebiasaan sederhana untuk menjaga modal dan mengurangi risiko, serta jebakan yang paling sering menjerat pemula.",
    kuis: [
      {
        "soal": "Apa yang sebaiknya disiapkan sebelum berinvestasi saham?",
        "pilihan": [
          "Dana darurat",
          "Uang pinjaman",
          "Daftar saham dari media sosial"
        ],
        "benar": 0,
        "jelas": "Dana darurat menjaga Anda tidak terpaksa menjual saham saat butuh uang mendadak.",
        "sumberFrasa": ["Siapkan dana darurat dulu sebelum berinvestasi saham"]
      },
      {
        "soal": "Apa yang dimaksud diversifikasi?",
        "pilihan": [
          "Menaruh semua modal di satu saham",
          "Menyebar modal ke beberapa saham dan sektor",
          "Sering keluar-masuk saham setiap hari"
        ],
        "benar": 1,
        "jelas": "Dengan menyebar modal, satu masalah tidak menghabiskan semua modal Anda. Diversifikasi mengurangi risiko, tetapi tidak menghilangkannya.",
        "sumberFrasa": ["Sebar ke beberapa saham dan sektor (diversifikasi), supaya satu masalah tidak menghabiskan semua modal"]
      },
      {
        "soal": "Ke mana Anda bisa memeriksa atau melaporkan tawaran investasi yang mencurigakan?",
        "pilihan": [
          "Ke orang yang menawarkannya",
          "Tidak perlu ke mana-mana",
          "Kontak OJK 157"
        ],
        "benar": 2,
        "jelas": "OJK menyediakan Kontak OJK 157 untuk bertanya atau melapor.",
        "sumberFrasa": ["Anda bisa memeriksanya atau melapor ke Kontak OJK 157"]
      },
      {
        "soal": "Apa yang dimaksud pom-pom saham?",
        "pilihan": [
          "Membeli rutin dengan jumlah tetap tiap bulan",
          "Menyebar modal ke beberapa saham dan sektor",
          "Harga dinaikkan beramai-ramai, lalu yang mengajak menjual duluan"
        ],
        "benar": 2,
        "jelas": "Pada pom-pom saham, harga dinaikkan beramai-ramai lalu yang mengajak menjual duluan. Karena itu, waspadai ajakan \"pasti naik\".",
        "sumberFrasa": ["harga dinaikkan beramai-ramai, lalu yang mengajak menjual duluan"]
      },
      {
        "soal": "Anda sudah menulis alasan membeli sebuah saham. Kapan sebaiknya alasan itu ditinjau?",
        "pilihan": [
          "Tidak perlu ditinjau lagi",
          "Setiap laporan kuartal; jika alasannya sudah tidak berlaku, itu sinyal untuk mengevaluasi ulang",
          "Hanya saat ada yang mengajak di media sosial"
        ],
        "benar": 1,
        "jelas": "Tentukan alasan membeli, tulis, lalu tinjau setiap laporan kuartal. Jika alasannya sudah tidak berlaku, itu sinyal untuk mengevaluasi ulang.",
        "sumberFrasa": ["Tentukan alasan membeli","tinjau setiap laporan kuartal","Jika alasannya sudah tidak berlaku, itu sinyal untuk mengevaluasi ulang"]
      }
    ],
    isi: `
      <h2>Kebiasaan yang melindungi</h2>
      <ul>
        <li><strong>Siapkan dana darurat dulu</strong> sebelum berinvestasi saham.</li>
        <li><strong>Sebar ke beberapa saham dan sektor</strong> (diversifikasi), supaya satu masalah tidak menghabiskan semua modal.</li>
        <li><strong>Tentukan alasan membeli</strong>, tulis, lalu tinjau setiap laporan kuartal. Jika alasannya sudah tidak berlaku, itu sinyal untuk mengevaluasi ulang.</li>
        <li><strong>Investasikan rutin</strong> dengan jumlah tetap tiap bulan, daripada menunggu waktu yang "pas".</li>
      </ul>

      <h2>Jebakan yang sering menjerat pemula</h2>
      <ul>
        <li><strong>Ikut-ikutan rekomendasi media sosial.</strong> OJK mewajibkan pihak yang memberi rekomendasi efek memiliki izin penasihat investasi. Waspadai ajakan "pasti naik".</li>
        <li><strong>Pom-pom saham</strong>: harga dinaikkan beramai-ramai, lalu yang mengajak menjual duluan.</li>
        <li><strong>Menitipkan dana ke perorangan</strong> dengan janji keuntungan tetap.</li>
        <li><strong>Memakai uang pinjaman</strong> untuk membeli saham.</li>
      </ul>
      <div class="kotak-penting">Kalau ada tawaran investasi yang mencurigakan, Anda bisa memeriksanya atau melapor ke Kontak OJK 157.</div>
    `
  },
  {
    id: "praktik-beli-pertama",
    judul: "Praktik: membeli saham pertama Anda",
    ringkas: "Latihan dengan uang virtual dulu, lalu langkah demi langkah membeli saham syariah sungguhan dengan jumlah kecil.",
    kuis: [
      {
        "soal": "Apa langkah pertama yang disarankan pelajaran ini?",
        "pilihan": [
          "Langsung setor dana besar ke RDN",
          "Latihan dengan Sharia Virtual Trading di aplikasi IDX Mobile",
          "Bergabung dengan grup yang membagikan kode saham"
        ],
        "benar": 1,
        "jelas": "Latihan dengan uang virtual dulu, terutama untuk merasakan saat harga turun.",
        "sumberFrasa": ["Buka fitur Sharia Virtual Trading","Perhatikan perasaan Anda saat harga turun"]
      },
      {
        "soal": "Sebelum memasang order beli, apa yang perlu dipastikan tentang sahamnya?",
        "pilihan": [
          "Saham itu tercatat di Daftar Efek Syariah",
          "Saham itu sedang ramai dibicarakan",
          "Harganya yang paling murah di bursa"
        ],
        "benar": 0,
        "jelas": "Cek status syariahnya di DES periode berjalan.",
        "sumberFrasa": ["Pastikan saham itu tercatat di Daftar Efek Syariah"]
      },
      {
        "soal": "Kapan sebaiknya Anda meninjau ulang saham yang Anda pegang?",
        "pilihan": [
          "Setiap kali harga naik atau turun",
          "Tidak perlu ditinjau",
          "Setiap kali laporan kuartal terbit"
        ],
        "benar": 2,
        "jelas": "Setiap laporan kuartal terbit, cek apakah alasan Anda dulu masih berlaku. Patokannya laporan keuangan, bukan pergerakan harga harian.",
        "sumberFrasa": ["Tinjau ulang setiap kali laporan kuartal terbit, bukan setiap kali harga naik-turun"]
      },
      {
        "soal": "Anda memesan 10 lot saham lewat e-IPO. Apa yang bisa terjadi setelah penjatahan?",
        "pilihan": [
          "Anda bisa mendapat kurang dari 10 lot, bahkan tidak mendapat sama sekali; dana yang tidak terpakai dikembalikan ke RDN",
          "Anda selalu mendapat tepat 10 lot",
          "Dana pesanan hangus bila Anda tidak mendapat saham"
        ],
        "benar": 0,
        "jelas": "Setelah penjatahan, saham yang didapat bisa lebih sedikit dari pesanan atau tidak ada sama sekali. Dana yang tidak terpakai dikembalikan ke RDN.",
        "sumberFrasa": ["lebih sedikit dari yang dipesan, bahkan tidak mendapat sama sekali","Dana yang tidak terpakai dikembalikan ke RDN"]
      },
      {
        "soal": "Apa yang berubah mulai ex date?",
        "pilihan": [
          "Dividen langsung masuk ke RDN semua pemegang saham",
          "Pembeli mulai hari itu tidak lagi berhak atas dividen tersebut, sehingga harga saham sering turun",
          "Harga saham selalu naik sebesar dividen"
        ],
        "benar": 1,
        "jelas": "Ex date adalah hari bursa sesudah cum date. Hak atas dividen sudah tidak ikut lagi bersama saham, sehingga harga sering turun. Besar penurunannya tidak tetap, bisa lebih kecil atau lebih besar daripada dividen.",
        "sumberFrasa": ["tidak lagi berhak atas dividen itu","harga saham sering turun","bisa lebih kecil atau lebih besar daripada dividen"]
      }
    ],
    isi: `
      <p>Pelajaran ini mengajak Anda praktik. Kerjakan berurutan dan jangan lompat ke uang sungguhan sebelum tahap latihan selesai.</p>

      <h2>Tahap 1: latihan tanpa uang sungguhan</h2>
      <ol>
        <li>Unduh aplikasi resmi <strong>IDX Mobile</strong> dari Bursa Efek Indonesia, lalu aktifkan <strong>Mode Syariah</strong>.</li>
        <li>Buka fitur <strong>Sharia Virtual Trading</strong>. Anda mendapat modal virtual dan harga yang bergerak sungguhan.</li>
        <li>Beli dua atau tiga saham syariah pilihan Anda dengan modal virtual itu. Tulis alasan Anda membeli masing-masing saham.</li>
        <li>Pantau selama dua sampai empat minggu. Perhatikan perasaan Anda saat harga turun. Ini latihan terpenting.</li>
      </ol>

      <h2>Tahap 2: siapkan rekening</h2>
      <ol>
        <li>Buka rekening di sekuritas berizin OJK yang menyediakan transaksi syariah (lihat pelajaran "Membuka rekening saham").</li>
        <li>Tunggu sampai rekening efek dan RDN aktif. Biasanya Anda menerima email atau notifikasi di aplikasi.</li>
        <li>Setor dana ke RDN sesuai rencana. Untuk permulaan, cukup jumlah kecil yang siap Anda tahan bertahun-tahun.</li>
      </ol>

      <h2>Tahap 3: memasang order beli</h2>
      <ol>
        <li>Cari kode saham di aplikasi sekuritas. Pastikan saham itu tercatat di Daftar Efek Syariah.</li>
        <li>Pilih <strong>Beli</strong>, isi <strong>harga</strong> dan <strong>jumlah lot</strong>. Periksa total yang akan terpotong dari RDN, termasuk biaya.</li>
        <li>Kirim order. Order bisa langsung terjadi (<em>matched</em>) atau menunggu sampai ada penjual di harga itu.</li>
        <li>Setelah dua hari bursa (T+2), saham tercatat atas nama Anda. Cek juga lewat AKSes KSEI.</li>
      </ol>

      <h2>Tahap 4: catat dan tinjau</h2>
      <ul>
        <li>Catat tanggal, harga, jumlah lot, biaya, dan alasan membeli.</li>
        <li>Pasang saham Anda di Radar Risiko Candra Analis agar Anda tahu bila muncul tanda masalah.</li>
        <li>Tinjau ulang setiap kali laporan kuartal terbit, bukan setiap kali harga naik-turun.</li>
      </ul>
      <h2>Cara ikut IPO lewat e-IPO dan menerima dividen</h2>
      <p>Bagian ini menjelaskan cara kerjanya agar Anda tidak bingung saat melihat jadwal di halaman Agenda. Ikut IPO atau memegang saham sampai dividen dibagikan adalah pilihan Anda sendiri, bukan langkah wajib.</p>
      <p><strong>Ikut IPO lewat e-IPO</strong></p>
      <ol>
        <li>Pastikan rekening efek dan RDN Anda sudah aktif di sekuritas yang melayani e-IPO.</li>
        <li>Baca prospektus perusahaan. Cek usaha, laporan keuangan, risiko, dan rencana penggunaan dana. Untuk saham syariah, pastikan prospektus atau pengumuman OJK menyebut sahamnya termasuk efek syariah.</li>
        <li>Pada masa penawaran umum, kirim pesanan (jumlah lot) lewat e-IPO di aplikasi sekuritas atau situs e-ipo.co.id. Dana pesanan harus ada di RDN dan ditahan sampai penjatahan.</li>
        <li>Setelah penjatahan, Anda bisa mendapat saham lebih sedikit dari yang dipesan, bahkan tidak mendapat sama sekali. Dana yang tidak terpakai dikembalikan ke RDN.</li>
        <li>Pada hari pencatatan di bursa, saham bisa diperjualbelikan. Harganya bisa naik atau turun dari harga IPO.</li>
      </ol>
      <p><strong>Membaca jadwal dividen</strong></p>
      <ol>
        <li><strong>Cum date</strong>: hari terakhir membeli saham di pasar reguler agar berhak atas dividen.</li>
        <li><strong>Ex date</strong>: hari bursa berikutnya; pembeli mulai hari ini tidak lagi berhak atas dividen itu, sehingga harga saham sering turun.</li>
        <li><strong>Recording date</strong>: daftar pemegang saham yang berhak dicatat, biasanya dua hari bursa sesudah cum date karena penyelesaian T+2.</li>
        <li><strong>Tanggal pembayaran</strong>: dividen masuk ke RDN Anda. Cek mutasi RDN dan AKSes KSEI. Soal pajaknya, lihat bagian "Pajak dividen" di bawah.</li>
      </ol>
      <p>Contoh hitungan: dividen Rp40 per saham dan Anda memegang 2 lot (200 lembar) pada recording date, maka dividen sebelum pajak = Rp40 × 200 = Rp8.000.</p>
      <p><strong>Mengapa harga saham biasanya bergerak di ex date?</strong></p>
      <p>Mulai ex date, orang yang membeli saham tidak lagi berhak atas dividen yang akan dibagikan. Hak atas dividen itu sudah tidak ikut lagi bersama saham, sehingga harga saham sering turun pada ex date atau sesudahnya. Sebagian investor yang membeli demi dividen juga mulai menjual sahamnya setelah haknya tercatat, sehingga tekanan jual bisa bertambah.</p>
      <p>Besar penurunannya tidak tetap. Harga juga dipengaruhi kabar perusahaan dan keadaan pasar hari itu, jadi penurunannya bisa lebih kecil atau lebih besar daripada dividen. Dividen yang diterima juga bisa terkena pajak. Karena itu, membeli saham menjelang cum date hanya demi dividen belum tentu memberi hasil lebih.</p>
      <p><em>Sumber: IDX Channel, "Harga Saham Turun Setelah Dividen Dibagikan? Ini Penyebab dan Cara Mengatasinya", 30 Sep 2024, di situs idxchannel.com.</em></p>
      <p><strong>Pajak dividen</strong></p>
      <p>Dividen termasuk penghasilan. Menurut penjelasan Direktorat Jenderal Pajak (DJP), untuk wajib pajak orang pribadi dalam negeri yang menerima dividen dari perusahaan di Indonesia ada dua kemungkinan:</p>
      <ol>
        <li><strong>Diinvestasikan di Indonesia</strong>: dividen dikecualikan dari pajak penghasilan (PPh) bila diinvestasikan di Indonesia dalam bentuk yang diatur, paling lambat akhir bulan ketiga setelah tahun pajak berakhir, dan ditahan minimal 3 tahun pajak. Penerima wajib melaporkan realisasi investasinya ke DJP setiap tahun sampai tahun ketiga.</li>
        <li><strong>Tidak diinvestasikan</strong>: dividen dikenai PPh final 10% dari nilai dividen. Pajak ini disetor sendiri oleh penerima, paling lambat tanggal 15 bulan berikutnya setelah dividen diterima.</li>
      </ol>
      <p>Dasar aturan yang disebut DJP: UU Pajak Penghasilan sebagaimana diubah UU Cipta Kerja (UU 11/2020) dan UU Harmonisasi Peraturan Perpajakan (UU 7/2021), serta PMK-18/PMK.03/2021. Mulai 1 Januari 2025, Pasal 37 sampai dengan Pasal 41 PMK-18/PMK.03/2021 dicabut oleh PMK Nomor 81 Tahun 2024 (aturan pelaksanaan Coretax), sehingga tata cara setor dan lapor kini mengikuti PMK 81/2024. Aturan pajak bisa berubah dan keadaan tiap orang berbeda. Candra Analis tidak memberi saran pajak pribadi; untuk keadaan Anda sendiri, periksa pajak.go.id atau tanyakan ke kantor pajak.</p>
      <p><em>Sumber: DJP, "Dividen, Hari Raya, dan Coretax", 20 Mar 2025; DJP, "Agar Pak Boy Bebas PPh Dividen Dalam Negeri", 2 Jun 2021; keduanya artikel pegawai DJP di situs pajak.go.id; Kementerian Keuangan, PMK Nomor 81 Tahun 2024 (ditetapkan 14 Okt 2024, berlaku 1 Jan 2025), di situs jdih.kemenkeu.go.id.</em></p>
      <div class="kotak-penting">Sisi syariah (Hana): Agenda Candra Analis hanya memuat IPO yang terbukti efek syariah dan dividen dari saham yang tercatat di Daftar Efek Syariah. Dividen bukan janji keuntungan tetap: jumlahnya diputuskan perusahaan dan bisa berubah setiap tahun, sedangkan harga saham bisa turun lebih besar daripada dividen yang diterima.</div>

      <div class="kotak-penting">Tujuan pembelian pertama adalah belajar prosesnya, bukan mencari untung besar. Mulai kecil, catat semuanya.</div>
    `
  },
  {
    id: "praktik-analisis-sendiri",
    judul: "Praktik: menganalisis perusahaan sendiri",
    ringkas: "Lembar kerja sepuluh langkah untuk menilai satu perusahaan dari laporan keuangannya.",
    kuis: [
      {
        "soal": "Apa yang pertama kali dicari di Bagian A lembar kerja?",
        "pilihan": [
          "Dari mana uang perusahaan itu datang",
          "Harga sahamnya hari ini",
          "Berapa orang yang membicarakannya"
        ],
        "benar": 0,
        "jelas": "Memahami usaha lebih penting daripada menghafal rasio.",
        "sumberFrasa": ["Dari mana uangnya datang? Tulis produk atau jasa utamanya dalam satu kalimat"]
      },
      {
        "soal": "Menurut lembar kerja ini, DER di atas 2 berarti…",
        "pilihan": [
          "Labanya sangat besar",
          "Utangnya berat",
          "Sahamnya otomatis syariah"
        ],
        "benar": 1,
        "jelas": "DER di atas 2 berarti total liabilitas lebih dari dua kali ekuitas.",
        "sumberFrasa": ["Di atas 2 berarti utangnya berat","hitung total liabilitas ÷ ekuitas"]
      },
      {
        "soal": "Anda belum bisa menjelaskan cara perusahaan itu menghasilkan uang. Apa yang disarankan?",
        "pilihan": [
          "Tetap lanjut asal PER-nya rendah",
          "Ikuti pendapat orang lain",
          "Tunda dulu sampai Anda memahaminya"
        ],
        "benar": 2,
        "jelas": "Keputusan Anda harus bisa dijelaskan dengan alasan Anda sendiri.",
        "sumberFrasa": ["Kalau Anda belum bisa menjelaskan cara perusahaan itu menghasilkan uang, pelajari usahanya dulu sebelum mengambil keputusan apa pun"]
      },
      {
        "soal": "Di Bagian A, di mana Anda memastikan perusahaan itu masih tercatat syariah?",
        "pilihan": [
          "Di Daftar Efek Syariah periode berjalan",
          "Di kolom komentar media sosial",
          "Di iklan perusahaan itu"
        ],
        "benar": 0,
        "jelas": "Status syariah dicek di Daftar Efek Syariah periode berjalan, karena daftarnya diperbarui berkala.",
        "sumberFrasa": ["Cek di Daftar Efek Syariah periode berjalan"]
      },
      {
        "soal": "Setelah menghitung ROE di Bagian B, angka itu dibandingkan dengan apa?",
        "pilihan": [
          "Dengan harga saham hari ini",
          "Dengan ROE dua pesaing yang Anda pilih di Bagian A",
          "Dengan jumlah karyawan perusahaan"
        ],
        "benar": 1,
        "jelas": "ROE dihitung dari laba bersih ÷ ekuitas, lalu dibandingkan dengan dua pesaing tadi agar angkanya punya pembanding.",
        "sumberFrasa": ["hitung laba bersih ÷ ekuitas","Bandingkan dengan dua pesaing tadi","Sebutkan dua perusahaan sejenis untuk pembanding"]
      }
    ],
    isi: `
      <p>Pilih satu perusahaan syariah yang produknya Anda kenal sehari-hari. Unduh laporan keuangan tahunan terbarunya dari situs BEI, lalu isi langkah-langkah di bawah. Tuliskan jawabannya di buku atau lembar kerja.</p>

      <h2>Bagian A: kenali usahanya</h2>
      <ol>
        <li><strong>Dari mana uangnya datang?</strong> Tulis produk atau jasa utamanya dalam satu kalimat.</li>
        <li><strong>Apakah masih tercatat syariah?</strong> Cek di Daftar Efek Syariah periode berjalan.</li>
        <li><strong>Siapa pesaingnya?</strong> Sebutkan dua perusahaan sejenis untuk pembanding.</li>
      </ol>

      <h2>Bagian B: periksa angkanya</h2>
      <ol start="4">
        <li><strong>Pendapatan</strong> tiga tahun terakhir: naik, datar, atau turun?</li>
        <li><strong>Laba bersih</strong> tiga tahun terakhir: apakah ikut naik bersama pendapatan?</li>
        <li><strong>ROE</strong>: hitung laba bersih ÷ ekuitas. Bandingkan dengan dua pesaing tadi.</li>
        <li><strong>DER</strong>: hitung total liabilitas ÷ ekuitas. Di atas 2 berarti utangnya berat.</li>
      </ol>

      <h2>Bagian C: harga dibanding laba dan dividen</h2>
      <ol start="8">
        <li><strong>PER</strong>: harga saham ÷ laba per saham. Bandingkan dengan pesaing dan dengan PER tahun-tahun sebelumnya.</li>
        <li><strong>Dividen</strong>: apakah rutin dibagikan? Berapa dividend yield-nya?</li>
      </ol>

      <h2>Bagian D: simpulkan sendiri</h2>
      <ol start="10">
        <li>Tulis tiga hal yang membuat Anda yakin dan tiga hal yang membuat Anda ragu tentang perusahaan ini. Keputusan Anda harus bisa dijelaskan dari daftar itu.</li>
      </ol>
      <div class="kotak-penting">Kalau Anda belum bisa menjelaskan cara perusahaan itu menghasilkan uang, pelajari usahanya dulu sebelum mengambil keputusan apa pun. Memahami usaha lebih penting daripada menghafal rasio.</div>
    `
  }
];
