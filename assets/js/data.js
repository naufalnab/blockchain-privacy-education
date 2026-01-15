const articles = [
    {
        id: "paradoks-kaca",
        title: "Paradoks Kaca: Sisi Gelap Transparansi Blockchain",
        kicker: "Laporan Khusus",
        img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2832&auto=format&fit=crop", // Placeholder or relevant image
        read: "6 menit",
        tags: ["Transparansi", "Privasi", "MEV"],
        content: `
      <p><em>Laporan Khusus: Memahami Sisi Lain Transparansi Blockchain dengan Bahasa Sederhana</em></p>

      <h3>Apa Itu "Paradoks Kaca"?</h3>
      <p>Banyak orang mengira Bitcoin dan crypto itu serba rahasia. Padahal faktanya justru sebaliknya: <strong>Blockchain itu seperti rumah kaca.</strong></p>
      <p>Bayangkan jika rekening bank Anda transparan. Siapapun—tetangga, penjual kopi, hingga penjahat—bisa melihat saldo Anda, dari mana uang Anda berasal, dan ke mana Anda mengirimnya. Itulah realitas blockchain saat ini. Transparansi ini bagus untuk mencegah korupsi, tapi buruk untuk privasi pribadi kita.</p>

      <h3>Mitos: "Crypto Itu Anonim"</h3>
      <p>Salah besar. Crypto itu <em>pseudonim</em> (punya nama samaran). Identitas Anda memang tidak tertulis sebagai "Budi" atau "Siti", tapi berupa deretan kode (misal: 0x7a2...).</p>
      <p>Masalahnya, jika sekali saja nama samaran ini ketahuan milik Anda (misalnya saat Anda transfer dari Tokocrypto/Indodax ke dompet pribadi), maka <strong>seluruh riwayat keuangan Anda terbuka selamanya</strong>. Tidak ada tombol "hapus" di blockchain.</p>

      <h3>Bahaya "Hutan Gelap" (Dark Forest)</h3>
      <p>Di dunia Ethereum (salah satu blockchain terbesar), ada fenomena yang disebut "Hutan Gelap". Ini seperti hutan rimba yang dipenuhi predator tak terlihat.</p>
      <p>Saat Anda kirim transaksi, transaksi itu masuk ke "ruang tunggu" (mempool) sebelum dicatat resmi. Di ruang tunggu ini, ada robot-robot canggih (bot) yang mengintai. Jika mereka melihat Anda mau beli token yang menguntungkan, mereka bisa:</p>
      <ul>
          <li>Menyalip antrian Anda (beli duluan).</li>
          <li>Menaikkan harga secara otomatis.</li>
          <li>Menjualnya kembali ke Anda dengan harga mahal.</li>
      </ul>
      <p>Ini disebut <strong>MEV</strong>, atau gampangnya: "uang palak digital". Anda rugi tanpa sadar.</p>

      <h3>Risiko Nyata: Kejahatan Fisik</h3>
      <p>Karena saldo Anda transparan, penjahat bisa tahu siapa "paus" (orang kaya) sebenarnya. Ini memicu risiko penculikan atau perampokan, karena mereka tahu pasti berapa harta yang Anda miliki di dompet digital Anda.</p>

      <h3>Solusi Masa Depan: Teknologi "Bukti Tanpa Rahasia"</h3>
      <p>Untungnya, para ahli sedang mengembangkan solusi bernama <strong>Zero-Knowledge Proofs (ZKP)</strong>.</p>
      <p>Bayangkan Anda ingin mengikuti pemungutan suara (voting) yang rahasia. Biasanya Anda harus menunjukkan KTP untuk verifikasi identitas. Dengan ZKP, Anda bisa membuktikan "Saya warga yang berhak memilih" tanpa perlu petugas tahu siapa nama Anda atau alamat rumah Anda. Suara Anda terhitung sah, namun identitas Anda tetap terjaga.</p>
      <p>Di blockchain, ini artinya kita bisa bertransaksi dengan aman dan jujur, tanpa harus menelanjangi data keuangan kita ke seluruh dunia.</p>

      <h3>ZKP vs Modular Privacy: Apa Bedanya?</h3>
      <p>Jika ZKP adalah <strong>"mesinnya"</strong> (teknologinya), maka Modular Privacy adalah <strong>"arsitekturnya"</strong> (cara pasangnya). Mari kita bedah dengan analogi sederhana: <strong>Rumah Kaca vs Gorden Pintar</strong>.</p>

      <h4>1. Masalah Lama: Rumah Kaca vs Bunker</h4>
      <p>Dulu, dunia blockchain terbagi dua kubu ekstrem:</p>
      <ul>
        <li><strong>Kubu Transparan (Bitcoin/Ethereum):</strong> Ibarat <strong>Rumah Kaca</strong>. Aman karena semua orang bisa mengawasi, tapi privasi nol. Semua orang tahu Anda sedang makan apa.</li>
        <li><strong>Kubu Privat (Monero/Zcash):</strong> Ibarat <strong>Bunker Beton</strong>. Tertutup rapat. Privasi maksimal, tapi pemerintah curiga, "Jangan-jangan di dalam lagi merakit bom?". Akibatnya, koin ini sering dilarang (banned).</li>
      </ul>

      <h4>2. Solusi Baru: Modular Privacy (Rumah Kaca dengan Gorden)</h4>
      <p>Modular Privacy adalah jalan tengahnya. Bayangkan Rumah Kaca tadi, tapi sekarang Anda memasang <strong>Gorden Pintar</strong> di kamar tidur.</p>
      <ul>
        <li>Ruang tamu tetap transparan (publik tahu Anda ada di rumah).</li>
        <li>Saat masuk kamar pribadi, Anda tarik gordennya (privasi aktif).</li>
        <li>Setelah selesai, Anda buka lagi.</li>
      </ul>
      <p>Artinya: Blockchain utamanya tetap transparan (aman & terpercaya), tapi aktivitas sensitif dilakukan di lapisan terpisah yang privat.</p>

      <h4>3. Cara Kerjanya: Kotak Hitam</h4>
      <p>Anda mengirim aset ke "Kotak Hitam" (Layer Eksekusi seperti Aztec). Di dalam kotak itu, Anda bebas bertransaksi tanpa dilihat orang. Setelah selesai, kotak hitam hanya melapor ke Ethereum: <em>"User ini sudah selesai trading, saldo akhirnya sekian."</em> Ethereum mencatat saldo akhir tanpa perlu tahu detail dapurnya.</p>

      <h4>4. Keunggulan Utama: Kepatuhan (Compliance)</h4>
      <p>Ini fitur andalannya. Di Modular Privacy (seperti <strong>Midnight</strong> atau <strong>Aztec</strong>), ada fitur "Viewing Key". Anda bisa memberikan kunci khusus ini ke Auditor atau Petugas Pajak (atau Dewan Syariah) untuk melihat transaksi Anda, tanpa membukanya ke seluruh dunia.</p>
      <p><em>"Privasi bagi publik, Transparansi bagi regulator."</em></p>

      <h4>Contoh Proyek</h4>
      <ul>
        <li><strong>Aztec Network:</strong> Layer 2 Ethereum yang terenkripsi ("Encrypted Ethereum").</li>
        <li><strong>Midnight:</strong> Sidechain Cardano untuk perlindungan data bisnis.</li>
        <li><strong>Secret Network:</strong> Smart contract yang otomatis terenkripsi.</li>
      </ul>

      <h3>Kenapa Kita Butuh Privasi? (Bukan Cuma Buat Kriminal)</h3>
      <p>Dulu, privasi identik dengan menyembunyikan kejahatan. Tapi di era Web3, privasi adalah soal <strong>kedaulatan data</strong>.</p>

      <h4>1. Agar Uang Tetap "Setara" (Fungibility)</h4>
      <p>Uang Rp100.000 lusuh nilainya sama dengan yang baru dari ATM. Tapi di blockchain yang terlalu transparan, jika koin Anda pernah mampir di dompet judi (walau bukan Anda pelakunya), koin itu bisa di-blacklist. Teknologi privasi memastikan "uang tetaplah uang" yang bisa diterima di mana saja.</p>

      <h4>2. Keamanan Tingkat Institusi</h4>
      <p>Bayangkan perusahaan menggunakan blockchain untuk menggaji karyawan. Tanpa privasi, kompetitor bisa tahu persis berapa gaji setiap staf dan siapa supplier mereka. Privasi membuat blockchain aman digunakan untuk bisnis serius.</p>

      <h3>Kegunaan Lain: Login Tanpa Sebar Data</h3>
      <p>Pernahkah Anda kesal harus memberi nomor HP hanya untuk login aplikasi? Dengan teknologi privasi (Identity Management), Anda bisa login cukup dengan bukti kriptografi, tanpa menyerahkan data pribadi ke server perusahaan.</p>

      <h3>Sudut Pandang Syariah: Menjaga Harta (Hifz al-Mal)</h3>
      <p>Dalam Islam, privasi bukan sarana maksiat, melainkan bentuk perlindungan. Menjaga harta dari pandangan hasad (<strong>'Ain</strong>) dan pencurian adalah bagian dari <em>Maqasid Syariah</em> (Hifz al-Mal). Selama tidak digunakan untuk penipuan (<em>gharar</em>) atau judi (<em>maisir</em>), fitur privasi justru melindungi martabat dan keamanan pemilik harta.</p>

      <h3>Kesimpulan</h3>
      <p>Dunia crypto sedang berbenah. Kita bergerak dari era "transparansi total yang berbahaya" menuju "privasi yang aman dan bertanggung jawab".</p>
      
      <p class="muted"><em>(Artikel ini telah disederhanakan untuk pembaca umum.)</em></p>
    `
    },

    {
        id: "panduan-kehalalan-crypto",
        title: "Panduan Menilai Kehalalan Proyek Crypto: Akad, Riba, Gharar",
        kicker: "Panduan Praktis",
        img: "https://wp.coinvestasi.com/wp-content/uploads/2021/11/Tiga-Alasan-Crypto-Haram-Menurut-MUI-1024x576.jpg",
        read: "8 menit",
        tags: ["Fiqh Muamalah", "Spot Only", "No Lending"],
        content: `
      <p>Dalam dunia cryptocurrency yang semakin berkembang, umat Muslim memerlukan panduan praktis untuk menilai kehalalan sebuah proyek crypto. Artikel ini akan membahas tiga pilar utama dalam penilaian syariah: Akad, Riba, dan Gharar.</p>

      <h3>1. Memahami Akad dalam Proyek Crypto</h3>
      <p>Akad adalah kontrak atau perjanjian yang mendasari suatu transaksi. Dalam konteks cryptocurrency, kita perlu memahami:</p>
      <ul>
        <li><strong>Bai' (Jual Beli):</strong> Transaksi spot cryptocurrency termasuk dalam kategori ini. Pertukaran aset digital dengan aset lain atau mata uang fiat harus memenuhi syarat serah terima (qabdh) secara hukmi.</li>
        <li><strong>Ijarah (Sewa):</strong> Beberapa skema staking dapat dikategorikan sebagai ijarah jika ada penyewaan aset dengan imbalan yang jelas.</li>
        <li><strong>Syirkah (Kemitraan):</strong> Liquidity pool dalam DeFi bisa jadi masuk kategori ini, namun perlu diperiksa apakah ada unsur riba di dalamnya.</li>
      </ul>

      <h3>2. Mendeteksi Unsur Riba</h3>
      <p>Riba adalah tambahan yang tidak dibenarkan dalam transaksi. Waspadai:</p>
      <ul>
        <li><strong>Interest-bearing accounts:</strong> Akun yang menjanjikan bunga tetap adalah riba fadhl.</li>
        <li><strong>Lending protocols:</strong> Platform pinjam-meminjam dengan bunga jelas haram.</li>
        <li><strong>Leveraged trading:</strong> Margin trading dengan leverage melibatkan pinjaman berbunga.</li>
      </ul>
      <p><em>Solusi Halal:</em> Fokus pada trading spot tanpa leverage, hindari semua bentuk lending dan borrowing dengan bunga.</p>

      <h3>3. Menghindari Gharar (Ketidakpastian Berlebihan)</h3>
      <p>Gharar adalah ketidakjelasan yang dapat menimbulkan perselisihan. Dalam crypto, gharar dapat muncul dari:</p>
      <ul>
        <li><strong>Tokenomics yang tidak jelas:</strong> Proyek tanpa whitepaper atau dokumentasi yang memadai.</li>
        <li><strong>Smart contract yang tidak diaudit:</strong> Risiko bug dan exploit yang tinggi.</li>
        <li><strong>Harga yang sangat volatil tanpa underlying asset:</strong> Meme coin tanpa utility nyata.</li>
      </ul>

      <h3>Checklist Praktis</h3>
      <p>Sebelum berinvestasi dalam proyek crypto, pastikan:</p>
      <ol>
        <li>✅ Proyek memiliki utility atau underlying asset yang jelas</li>
        <li>✅ Tidak ada mekanisme bunga atau lending</li>
        <li>✅ Smart contract telah diaudit oleh pihak ketiga</li>
        <li>✅ Tokenomics transparan dan masuk akal</li>
        <li>✅ Tim proyek teridentifikasi dengan jelas</li>
        <li>✅ Tidak ada unsur gambling atau spekulasi berlebihan</li>
      </ol>

      <h3>Kesimpulan</h3>
      <p>Menilai kehalalan proyek crypto memerlukan pemahaman mendalam tentang prinsip-prinsip muamalah dalam Islam. Tiga pilar utama—Akad, Riba, dan Gharar—harus dipertimbangkan secara komprehensif. Konsultasikan dengan ulama yang memahami teknologi blockchain untuk mendapatkan panduan yang lebih spesifik.</p>
      
      <p class="muted"><em>Disclaimer: Artikel ini bersifat edukatif dan bukan fatwa resmi. Selalu konsultasikan dengan ulama atau lembaga fatwa terpercaya untuk keputusan investasi Anda.</em></p>
    `
    }
];
