const allCardsData = [
    // --- MAJOR ARCANA ---
    { "id": 1, "category": "major", "title": "The Fool", "role": "Sang Pengembara Naif", "image": "the_fool.png", "prophecy": "Langkah yang diambil tanpa pertimbangan dapat membawa mu pada kejadian tak terduga.", "warning": "Kecerobohan kecil berpotensi berubah menjadi nasib buruk. jika hari ini aku tidak berhati-hati maka nasib buruk akan menghampiri." },
    { "id": 2, "category": "major", "title": "The Magician", "role": "Sang Penggerak Kehendak", "image": "the_Magician.png", "prophecy": "Kesempatan akan muncul melalui kemampuanmu sendiri. percaya akan kemampuan dan bakat mu sejatinya kamu akan berhasil jika mendorong keras batas mu.", "warning": "Kecerdikan yang digunakan untuk memanipulasi dapat berbalik merugikan." },
    { "id": 3, "category": "major", "title": "The High Priestess", "role": "Sang Penjaga Rahasia", "image": "the_High_Priestess.png", "prophecy": "Sebuah kebenaran tersembunyi perlahan akan terungkap melalui intuisi, kejujuran dan kebijaksanaan mu sudah membawa mu sejauh ini.", "warning": "Terlalu menutup diri dapat membuatmu kehilangan realita." },
    { "id": 4,  "category": "major", "title": "The Empress", "role": "Sang Ibu Pertiwi", "image": "the_Empress.png", "prophecy": "Kreativitas dan kelimpahan sedang mengalir dalam hidupmu.", "warning": "Sifat terlalu memanjakan dapat menghambat kemandirian orang lain. terkadang emosi dan ego mu perlu di kontrol." },
    { "id": 5,  "category": "major", "title": "The Emperor", "role": "Sang Penguasa Struktur", "image": "the_Emperor.png", "prophecy": "Disiplin dan otoritas akan membantumu mencapai stabilitas. keberuntungan akan menyertai mu jika kamu menjadi yang terdepan", "warning": "Ketegasan yang berlebihan bisa berubah menjadi tirani." },
    { "id": 6, "category": "major", "title": "The Hierophant", "role": "Sang Penjaga Tradisi", "image": "the_Hierophant.png", "prophecy": "Mengikuti aturan atau bimbingan dari mentor akan membawamu pada jawaban. tetaplah berpegang teguh pada pada pendirian religius mu", "warning": "Ketaatan buta pada tradisi dapat menghambat inovasi." },
    { "id": 7, "category": "major", "title": "The Lovers", "role": "Sang Penyelaras Pilihan", "image": "the_Lovers.png", "prophecy": "Sebuah keputusan penting harus diambil berdasarkan nilai moral dan kasih. cinta mu pada semua orang suatu saat akan terbalaskan sebagai bantuan di kala sulit.", "warning": "Keraguan yang terlalu lama dapat merusak hubungan yang ada." },
    { "id": 8, "category": "major", "title": "The Chariot", "role": "Sang Penakluk Rintangan", "image": "the_Chariot.png", "prophecy": "Kemenangan akan diraih melalui tekad kuat dan kendali diri, kamu akan mengalami nasib buruk jika tidak mengatur ego mu.", "warning": "Kehilangan fokus akan membuat situasi menjadi liar tak terkendali." },
    { "id": 9, "category": "major", "title": "Strength", "role": "Sang Kekuatan Lembut", "image": "Strength.png", "prophecy": "Keberanian batin lebih kuat dari kekerasan fisik, sesekali kamu harus melawan secara mental", "warning": "Kemarahan yang meledak-ledak akan merusak wibawamu." },
    { "id": 10, "category": "major", "title": "The Hermit", "role": "Sang Pencari Cahaya", "image": "the_Hermit.png", "prophecy": "Waktunya untuk refleksi diri dan mencari kebenaran di dalam kesunyian.pergilah menenangkan jiwa di suatu tempat dimasa lampau.", "warning": "Mengisolasi diri terlalu lama dapat membuatmu merasa terasing." },
    { "id": 11, "category": "major", "title": "Wheel of Fortune", "role": "Sang Pemutar Nasib", "image": "wheel_of_Fortune.png", "prophecy": "Perubahan besar tidak bisa dihindari, siklus baru akan dimulai. jalan takdirmu tidak terlihat, bagaikan kertas putih, takdir mu ada di pilihan mu", "warning": "Jangan terlena saat di atas, karena roda akan terus berputar. hati hatilah dalam bertindak karena takdir seseorang dapat berubah" },
    { "id": 12, "category": "major", "title": "Justice", "role": "Sang Penegak Kebenaran", "image": "Justice.png", "prophecy": "Segala tindakan akan mendapatkan konsekuensi yang adil. kamu adalah sesosok yang berpegang teguh pada keadilan.", "warning": "Ketidakjujuran akan segera terungkap dan membuahkan hukuman." },
    { "id": 13, "category": "major", "title": "The Hanged Man", "role": "Sang Pengamat Terbalik", "image": "the_Hanged_Man.png", "prophecy": "Pengorbanan diperlukan untuk mendapatkan perspektif yang baru. berkorban pada sesuatu yang kecil akan membawa mu pada hasil yang besar.", "warning": "kamu mungkin sering berkorban pada orang lain tanpa memperdulikan diri sendiri, tetapi hanya berakhir sia sia." },
    { "id": 14, "category": "major", "title": "Death", "role": "Sang Pembawa Transformasi", "image": "Death.png", "prophecy": "Akhir dari sebuah fase untuk memberi jalan bagi sesuatu yang baru. ketidak beruntung mu hari ini mungkin akan mengakhiri suatu hubungan.", "warning": "Melawan perubahan hanya akan menambah penderitaan. hindari lah kebahagiaan berlebih." },
    { "id": 15, "category": "major", "title": "Temperance", "role": "Sang Penyeimbang", "image": "Temperance.png", "prophecy": "Kesabaran dan moderasi adalah kunci kedamaian saat ini.", "warning": "Ketidakseimbangan emosi akan mengacaukan rencana besarmu." },
    { "id": 16, "category": "major", "title": "The Devil", "role": "Sang Pengikat Hasrat", "image": "the_Devil.png", "prophecy": "Kamu mungkin merasa terjebak oleh ambisi atau kebiasaan buruk.", "warning": "Kesenangan sesaat dapat menjadi jeratan jangka panjang." },
    { "id": 17, "category": "major", "title": "The Tower", "role": "Sang Peruntuh Ego", "image": "the_Tower.png", "prophecy": "Kehancuran mendadak terjadi untuk merobohkan pondasi yang salah.", "warning": "Guncangan ini tak terelakkan, jangan mencoba bertahan pada yang runtuh." },
    { "id": 18, "category": "major", "title": "The Star", "role": "Sang Pembawa Harapan", "image": "the_Star.png", "prophecy": "Masa penyembuhan dan inspirasi baru akan segera datang. hal yang menyenangkan akan membuat mu bersinar.", "warning": "Harapan kosong tanpa usaha tidak akan mengubah kenyataan." },
    { "id": 19, "category": "major", "title": "The Moon", "role": "Sang Pembisik Misteri", "image": "the_Moon.png", "prophecy": "Intuisi memberi petunjuk, meski kenyataan belum sepenuhnya terlihat.", "warning": "Ilusi dan ketakutan batin dapat menyesatkan keputusanmu." },
    { "id": 20, "category": "major", "title": "The Sun", "role": "Sang Cahaya Kehidupan", "image": "the_Sun.png", "prophecy": "Keberhasilan dan kebahagiaan terbuka di hadapanmu.", "warning": "Kepercayaan diri berlebih membuatmu meremehkan masalah kecil." },
    { "id": 21, "category": "major", "title": "Judgement", "role": "Sang Panggilan Jiwa", "image": "the_Judgement.png", "prophecy": "Momen kesadaran akan mengubah cara melihat masa lalu.", "warning": "Mengabaikan pelajaran masa lalu membuat kesalahan terulang." },
    { "id": 22, "category": "major", "title": "The World", "role": "Sang Penyempurna Siklus", "image": "the_World.png", "prophecy": "Pencapaian besar dan rasa syukur atas perjalanan yang selesai.", "warning": "Jangan berhenti belajar meskipun satu tujuan telah tercapai." },

    // --- SWORDS (Logic & Intellect) ---
    { "id": 101, "category": "swords", "title": "Ace of Swords", "role": "Sang Percikan Kebenaran", "image": "ace_of_swords.png", "prophecy": "Ide baru muncul dengan jernih. Gunakan logika untuk membuka jalan.", "warning": "Ketajaman pikiran tanpa empati dapat melukai orang lain." },
    { "id": 102, "category": "swords", "title": "Two of Swords", "role": "Sang Penutup Mata", "image": "two_of_swords.png", "prophecy": "Kamu berada di antara dua pilihan sulit. Keseimbangan diperlukan.", "warning": "Menghindari keputusan terlalu lama dapat memperburuk keadaan." },
    { "id": 103, "category": "swords", "title": "Three of Swords", "role": "Sang Luka Hati", "image": "three_of_swords.png", "prophecy": "Kekecewaan muncul untuk membuka pemahaman lebih dalam tentang diri.", "warning": "Menahan rasa sakit tanpa menghadapinya memperpanjang penderitaan." },
    { "id": 104, "category": "swords", "title": "Four of Swords", "role": "Sang Peristirahat", "image": "four_of_swords.png", "prophecy": "Waktunya istirahat sejenak untuk memulihkan energi mental.", "warning": "Terlalu lama diam bisa membuatmu kehilangan momentum." },
    { "id": 105, "category": "swords", "title": "Five of Swords", "role": "Sang Pemenang Kosong", "image": "five_of_swords.png", "prophecy": "Kemenangan diraih, namun ada harga sosial atau mental yang dibayar.", "warning": "Ego yang tinggi akan menjauhkanmu dari dukungan orang lain." },
    { "id": 107, "category": "swords", "title": "Seven of Swords", "role": "Sang Pencuri Strategi", "image": "seven_of_swords.png", "prophecy": "Diplomasi atau cara rahasia mungkin diperlukan untuk menghindari konflik.", "warning": "Ketidakjujuran akan merusak kepercayaan secara permanen." },
    { "id": 109, "category": "swords", "title": "Nine of Swords", "role": "Sang Penjaga Kecemasan", "image": "nine_of_swords.png", "prophecy": "Kekhawatiran berlebih sedang menghantui pikiranmu.", "warning": "Masalah seringkali tidak seburuk yang dibayangkan pikiranmu." },
    { "id": 111, "category": "swords", "title": "Page of Swords", "role": "Sang Pembawa Kabar Tajam", "image": "page_of_swords.png", "prophecy": "Informasi baru akan datang. Sikap waspada sangat diperlukan.", "warning": "Bereaksi terlalu cepat tanpa data akan menimbulkan kesalahan." },
    { "id": 112, "category": "swords", "title": "Knight of Swords", "role": "Sang Penyerbu Cepat", "image": "knight_of_swords.png", "prophecy": "Tindakan cepat akan mengubah situasi secara drastis.", "warning": "Terlalu tergesa-gesa akan menimbulkan konflik baru." },
    { "id": 113, "category": "swords", "title": "Queen of Swords", "role": "Sang Ratu Ketajaman", "image": "queen_of_swords.png", "prophecy": "Kejelasan pikiran membantumu melihat kebenaran tanpa ilusi.", "warning": "Sikap terlalu dingin membuat orang lain merasa terasing." },
    // --- SWORDS (Logic & Intellect) - LANJUTAN ---
    { 
        "id": 106, 
        "category": "swords", 
        "title": "Six of Swords", 
        "role": "Sang Penyeberang Tenang", 
        "image": "six_of_swords.png", 
        "prophecy": "Kamu sedang bergerak meninggalkan masa lalu yang bergejolak menuju perairan yang lebih tenang. Proses pemulihan mental sedang berlangsung.", 
        "warning": "Membawa beban emosional yang terlalu berat hanya akan memperlambat perjalananmu menuju kedamaian." 
    },
    { 
        "id": 108, 
        "category": "swords", 
        "title": "Eight of Swords", 
        "role": "Sang Tawanan Pikiran", 
        "image": "eight_of_swords.png", 
        "prophecy": "Kamu merasa terjebak dalam situasi sulit, padahal ikatan yang membelenggumu sebenarnya longgar. Kuncinya ada pada caramu memandang masalah.", 
        "warning": "Berhenti menyalahkan keadaan; seringkali penjara yang paling nyata adalah pikiran negatifmu sendiri." 
    },
    { 
        "id": 110, 
        "category": "swords", 
        "title": "Ten of Swords", 
        "role": "Sang Titik Balik Terendah", 
        "image": "ten_of_swords.png", 
        "prophecy": "Siklus penderitaan atau pengkhianatan telah mencapai puncaknya. Tidak ada jalan lain selain bangkit, karena fajar akan segera menyingsing.", 
        "warning": "Jangan terus meratapi kekalahan; terimalah kenyataan pahit ini sebagai akhir dari beban lama." 
    },
    { 
        "id": 114, 
        "category": "swords", 
        "title": "King of Swords", 
        "role": "Sang Hakim Kebenaran", 
        "image": "king_of_swords.png", 
        "prophecy": "Otoritas dan ketajaman analisismu dibutuhkan untuk memutus sebuah perkara besar. Tetaplah berdiri tegak pada prinsip keadilan.", 
        "warning": "Integritas tanpa belas kasihan akan membuatmu terlihat kejam di mata orang-orang yang kamu pimpin." 
    },

    // --- CUPS (Emotions & Relationships) ---
    { "id": 116, "category": "cups", "title": "Two of Cups", "role": "Sang Ikatan Hati", "image": "two_of_cups.png", "prophecy": "Hubungan yang saling memahami akan semakin kuat.", "warning": "Ketergantungan emosional berlebih membuat hubungan rapuh." },
    // --- CUPS (Emotions & Relationships) - LANJUTAN ---
    { 
        "id": 115, 
        "category": "cups", 
        "title": "Ace of Cups", 
        "role": "Sang Cawan Ketulusan", 
        "image": "ace_of_cups.png", 
        "prophecy": "Sebuah awal baru dalam hal rasa akan segera menyapa. Ketulusanmu dalam menerima kehadiran orang lain akan membuka pintu kebahagiaan yang selama ini tertutup.", 
        "warning": "Jangan biarkan emosi yang meluap membuatmu kehilangan logika dalam menilai niat seseorang." 
    },
    { 
        "id": 118, 
        "category": "cups", 
        "title": "Four of Cups", 
        "role": "Sang Pengamat Jenuh", 
        "image": "four_of_cups.png", 
        "prophecy": "Terlalu terpaku pada apa yang tidak kamu miliki akan membuatmu melewatkan uluran tangan yang ada di depan mata. Cobalah untuk sedikit lebih terbuka.", 
        "warning": "Sifat apatis atau meremehkan bantuan orang lain dapat membuatmu benar-benar sendirian di masa sulit." 
    },
    { 
        "id": 121, 
        "category": "cups", 
        "title": "Seven of Cups", 
        "role": "Sang Pemimpi Ulung", 
        "image": "seven_of_cups.png", 
        "prophecy": "Banyak peluang dan imajinasi menarik yang muncul di benakmu saat ini. Namun, kamu harus berani memilih satu fokus untuk diwujudkan.", 
        "warning": "Terjebak dalam khayalan tanpa aksi nyata hanya akan membuang waktumu yang berharga." 
    },
    { 
        "id": 123, 
        "category": "cups", 
        "title": "Nine of Cups", 
        "role": "Sang Pemilik Kepuasan", 
        "image": "nine_of_cups.png", 
        "prophecy": "Harapan besar yang selama ini kamu simpan dalam doa kemungkinan besar akan segera terwujud. Nikmatilah momen keberhasilan ini dengan penuh rasa syukur.", 
        "warning": "Kepuasan diri yang berlebihan bisa menjerumuskanmu pada sifat sombong yang tidak disukai lingkunganmu." 
    },
    { 
        "id": 125, 
        "category": "cups", 
        "title": "Page of Cups", 
        "role": "Sang Pembawa Pesan Kalbu", 
        "image": "page_of_cups.png", 
        "prophecy": "Seseorang yang lebih muda atau sebuah kabar yang menyentuh hati akan datang memberikan inspirasi baru bagi sisi kreatifmu.", 
        "warning": "Kenaifan dalam memandang masalah serius dapat membuatmu dimanfaatkan oleh orang yang tidak bertanggung jawab." 
    },
    { 
        "id": 126, 
        "category": "cups", 
        "title": "Knight of Cups", 
        "role": "Sang Pembawa Tawaran Setia", 
        "image": "knight_of_cups.png", 
        "prophecy": "Sebuah ajakan atau tawaran kerja sama yang didasari rasa saling percaya akan muncul. Ikuti intuisimu karena ini adalah peluang yang baik.", 
        "warning": "Terlalu romantis atau idealis dalam memandang realita dapat membuatmu kecewa jika hasil tidak sesuai ekspektasi." 
    },
    { 
        "id": 128, 
        "category": "cups", 
        "title": "King of Cups", 
        "role": "Sang Penguasa Ketenangan", 
        "image": "king_of_cups.png", 
        "prophecy": "Kebijaksanaanmu dalam mengatur perasaan adalah kekuatan terbesarmu. Orang-orang di sekitarmu akan mencari perlindungan dan nasihat darimu.", 
        "warning": "Menekan emosi pribadi demi menjaga perasaan orang lain secara terus-menerus akan menjadi beban mental bagi dirimu sendiri." 
    },
    { "id": 117, "category": "cups", "title": "Three of Cups", "role": "Sang Perayaan", "image": "three_of_cups.png", "prophecy": "Momen kebahagiaan bersama teman atau keluarga akan muncul.", "warning": "Kesenangan berlebih membuatmu melupakan tanggung jawab."
    },
    { "id": 119, "category": "cups", "title": "Five of Cups", "role": "Sang Penatap Penyesalan", "image": "five_of_cups.png", "prophecy": "Jangan terlalu lama meratapi apa yang sudah hilang.", "warning": "Fokus pada kegagalan membuatmu tidak melihat peluang tersisa." },
    { "id": 120, "category": "cups", "title": "Six of Cups", "role": "Sang Nostalgia", "image": "six_of_cups.png", "prophecy": "Kenangan masa lalu atau teman lama akan membawa kehangatan.", "warning": "Terjebak masa lalu menghambat langkahmu di masa depan." },
    { "id": 122, "category": "cups", "title": "Eight of Cups", "role": "Sang Pencari Makna", "image": "eight_of_cups.png", "prophecy": "Meninggalkan situasi yang tidak lagi memberi kepuasan batin.", "warning": "Perjalanan ini mungkin terasa sepi namun diperlukan." },
    { "id": 124, "category": "cups", "title": "Ten of Cups", "role": "Sang Harmoni Sempurna", "image": "ten_of_cups.png", "prophecy": "Kebahagiaan emosional dalam keluarga atau komunitas tercapai.", "warning": "Abaikan konflik kecil agar harmoni tetap terjaga." },
    { "id": 127, "category": "cups", "title": "Queen of Cups", "role": "Sang Ratu Empati", "image": "queen_of_cups.png", "prophecy": "Kepekaan emosionalmu adalah sumber kekuatanmu saat ini.", "warning": "Terlalu menyerap emosi orang lain dapat menguras energimu." },

    // --- WANDS (Ambition & Passion) ---
    { "id": 129, "category": "wands", "title": "Ace of Wands", "role": "Sang Percikan Awal", "image": "ace_of_wands.png", "prophecy": "Ide besar muncul. Segera ambil langkah awal untuk sukses.", "warning": "Semangat impulsif tanpa rencana matang akan sia-sia." },
    { "id": 130, "category": "wands", "title": "Two of Wands", "role": "Sang Perencana Jalan", "image": "two_of_wands.png", "prophecy": "Perencanaan matang membuka jalan menuju peluang lebih besar.", "warning": "Terlalu lama merencana tanpa bertindak membuat kesempatan lewat." },
    { "id": 131, "category": "wands", "title": "Three of Wands", "role": "Sang Penjelajah Kesempatan", "image": "three_of_wands.png", "prophecy": "Usaha yang kamu tanam mulai menunjukkan tanda keberhasilan.", "warning": "Harapan terlalu tinggi bisa berujung kecewa jika tidak realistis." },
    { "id": 132, "category": "wands", "title": "Four of Wands", "role": "Sang Fondasi Stabil", "image": "four_of_wands.png", "prophecy": "Perayaan kecil atau keberhasilan dalam rumah tangga.", "warning": "Jangan cepat puas, pondasi harus terus diperkuat." },
    { "id": 133, "category": "wands", "title": "Five of Wands", "role": "Sang Kompetisi", "image": "five_of_wands.png", "prophecy": "Ada persaingan atau perdebatan kecil yang harus dihadapi.", "warning": "Jangan biarkan perselisihan kecil merusak kerja sama tim." },
    { "id": 134, "category": "wands", "title": "Six of Wands", "role": "Sang Pemenang", "image": "six_of_wands.png", "prophecy": "Pengakuan atas usahamu akan segera datang secara publik.", "warning": "Kesombongan atas kemenangan akan menjatuhkanmu kembali." },
    { "id": 135, "category": "wands", "title": "Seven of Wands", "role": "Sang Pertahanan", "image": "seven_of_wands.png", "prophecy": "Kamu harus mempertahankan posisi atau pendapatmu dari tekanan.", "warning": "Kelelahan mental bisa menyerang jika terus bersikap defensif." },
    { "id": 136, "category": "wands", "title": "Eight of Wands", "role": "Sang Gerak Cepat", "image": "eight_of_wands.png", "prophecy": "Berita atau kemajuan akan datang dengan sangat cepat.", "warning": "Situasi yang terlalu cepat bisa membuatmu kehilangan kendali." },
    { "id": 140, "category": "wands", "title": "Knight of Wands", "role": "Sang Penakluk Ambisi", "image": "knight_of_wands.png", "prophecy": "Energi besar mendorongmu untuk mengejar tujuan dengan api.", "warning": "Tindakan impulsif membawa risiko besar bagi stabilitasmu." },
    // --- WANDS (Ambition & Passion) - LANJUTAN ---
    { 
        "id": 137, 
        "category": "wands", 
        "title": "Nine of Wands", 
        "role": "Sang Penjaga Batas", 
        "image": "nine_of_wands.png", 
        "prophecy": "Meski kamu merasa lelah dan hampir menyerah, pertahananmu sebenarnya sangat kokoh. Sedikit lagi usaha, dan tantangan ini akan terlewati.", 
        "warning": "Kewaspadaan yang berlebihan bisa berubah menjadi paranoia; jangan sampai kamu menutup diri dari bantuan yang tulus." 
    },
    { 
        "id": 138, 
        "category": "wands", 
        "title": "Ten of Wands", 
        "role": "Sang Pemikul Beban", 
        "image": "ten_of_wands.png", 
        "prophecy": "Kamu sudah hampir sampai di garis finish, namun beban yang kamu bawa terasa sangat berat. Delegasikan tugasmu jika ingin mencapai tujuan dengan selamat.", 
        "warning": "Memaksakan diri memikul segalanya sendirian hanya akan membuatmu hancur sebelum sempat menikmati hasil kerja kerasmu." 
    },
    { 
        "id": 139, 
        "category": "wands", 
        "title": "Page of Wands", 
        "role": "Sang Pembawa Pesan Api", 
        "image": "page_of_wands.png", 
        "prophecy": "Sebuah ide kreatif atau kabar menggembirakan tentang peluang baru akan segera datang. Sambutlah dengan keberanian dan antusiasme tinggi.", 
        "warning": "Semangat yang meledak-ledak tanpa rencana yang konkret hanya akan berakhir menjadi asap tanpa api." 
    },
    { 
        "id": 141, 
        "category": "wands", 
        "title": "Queen of Wands", 
        "role": "Sang Ratu Karisma", 
        "image": "queen_of_wands.png", 
        "prophecy": "Kepercayaan dirimu sedang berada di puncaknya. Gunakan daya tarik dan energimu untuk memimpin serta menginspirasi orang-orang di sekitarmu.", 
        "warning": "Ego yang terlalu besar dapat membuatmu menjadi sosok yang dominan dan sulit menerima masukan dari orang lain." 
    },
    { 
        "id": 142, 
        "category": "wands", 
        "title": "King of Wands", 
        "role": "Sang Pemimpin Visi", 
        "image": "king_of_wands.png", 
        "prophecy": "Kamu memiliki visi yang jelas dan kemampuan untuk mewujudkannya menjadi kenyataan. Sekarang adalah waktu yang tepat untuk mengambil langkah besar.", 
        "warning": "Ketidaksabaran dalam mengejar hasil akhir dapat membuatmu mengabaikan detail-detail penting yang bisa berakibat fatal." 
    },

    // --- PENTACLES (Wealth & Stability) ---
    { "id": 145, "category": "pentacles", "title": "Three of Pentacles", "role": "Sang Pembangun", "image": "three_of_pentacles.png", "prophecy": "Kerjasama tim membawa kemajuan nyata dan kokoh.", "warning": "Mengabaikan kontribusi orang lain merusak kerja sama." },
    { "id": 146, "category": "pentacles", "title": "Four of Pentacles", "role": "Sang Penjaga Milik", "image": "four_of_pentacles.png", "prophecy": "Stabilitas keuangan tercapai, namun ada kecenderungan pelit.", "warning": "Ketakutan akan kehilangan menghambat aliran peluang baru." },
    { "id": 148, "category": "pentacles", "title": "Six of Pentacles", "role": "Sang Kedermawanan", "image": "six_of_pentacles.png", "prophecy": "Ada pertukaran energi atau bantuan materi yang adil.", "warning": "Memberi dengan pamrih akan merusak ketulusan bantuanmu." },
    { "id": 149, "category": "pentacles", "title": "Seven of Pentacles", "role": "Sang Penanti Hasil", "image": "seven_of_pentacles.png", "prophecy": "Waktunya bersabar melihat hasil dari kerja kerasmu selama ini.", "warning": "Ketidaksabaran bisa membuatmu memanen hasil sebelum matang." },
    { "id": 150, "category": "pentacles", "title": "Eight of Pentacles", "role": "Sang Pengrajin Tekun", "image": "eight_of_pentacles.png", "prophecy": "Fokus pada pengembangan diri dan detail pekerjaan membawa hasil.", "warning": "Terlalu perfeksionis membuat pekerjaanmu tidak pernah selesai." },
    { "id": 151, "category": "pentacles", "title": "Nine of Pentacles", "role": "Sang Kemandirian Mewah", "image": "nine_of_pentacles.png", "prophecy": "Menikmati hasil kerja keras dalam kemandirian dan kenyamanan.", "warning": "Kesendirian yang terlalu nyaman bisa membuatmu sulit bergaul." },
    { "id": 152, "category": "pentacles", "title": "Ten of Pentacles", "role": "Sang Warisan Abadi", "image": "ten_of_pentacles.png", "prophecy": "Keberhasilan finansial jangka panjang dan kebahagiaan keluarga.", "warning": "Masalah harta bisa memicu konflik jika tidak dikelola bijak." },
    { "id": 153, "category": "pentacles", "title": "Page of Pentacles", "role": "Sang Pembelajar Praktis", "image": "page_of_pentacles.png", "prophecy": "Peluang baru dalam karir atau pendidikan mulai terlihat.", "warning": "Kurangnya disiplin membuat kesempatan ini tidak berkembang." },
    { "id": 155, "category": "pentacles", "title": "Queen of Pentacles", "role": "Sang Ratu Kemakmuran", "image": "queen_of_pentacles.png", "prophecy": "Kestabilan materi dan kepedulian dapat berjalan bersamaan.", "warning": "Terlalu mengutamakan orang lain membuatmu lupa diri sendiri." },
    { "id": 156, "category": "pentacles", "title": "King of Pentacles", "role": "Sang Penguasa Kemakmuran", "image": "king_of_pentacles.png", "prophecy": "Pengelolaan bijaksana membawa kemakmuran yang sangat stabil.", "warning": "Terlalu fokus pada materi bisa membuatmu kehilangan sisi spiritual." },
    // --- PENTACLES (Wealth & Stability) - LANJUTAN ---
    { 
        "id": 143, 
        "category": "pentacles", 
        "title": "Ace of Pentacles", 
        "role": "Sang Benih Kemakmuran", 
        "image": "ace_of_pentacles.png", 
        "prophecy": "Sebuah peluang emas dalam hal materi atau karier baru saja mengetuk pintumu. Ini adalah benih yang jika kamu tanam dengan tekun akan menjadi pohon kekayaan yang rindang.", 
        "warning": "Peluang besar tidak akan menghasilkan apa pun jika kamu terlalu malas untuk segera mengambil langkah nyata." 
    },
    { 
        "id": 144, 
        "category": "pentacles", 
        "title": "Two of Pentacles", 
        "role": "Sang Penjaga Keseimbangan", 
        "image": "two_of_pentacles.png", 
        "prophecy": "Kamu sedang mencoba menyeimbangkan dua hal penting dalam hidupmu, mungkin antara pekerjaan dan kehidupan pribadi. Tetaplah fleksibel menghadapi perubahan arus.", 
        "warning": "Terlalu memaksakan diri menangani semua hal sendirian akan membuatmu kehilangan kendali dan jatuh kelelahan." 
    },
    { 
        "id": 147, 
        "category": "pentacles", 
        "title": "Five of Pentacles", 
        "role": "Sang Pencari Perlindungan", 
        "image": "five_of_pentacles.png", 
        "prophecy": "Masa sulit atau kekurangan mungkin sedang menyapa, namun sebenarnya bantuan ada di dekatmu. Jangan biarkan gengsi menghalangimu mencari tempat bernaung.", 
        "warning": "Terus fokus pada kemiskinan atau kegagalan hanya akan membuatmu buta terhadap pintu kesempatan yang masih terbuka." 
    },
    { 
        "id": 154, 
        "category": "pentacles", 
        "title": "Knight of Pentacles", 
        "role": "Sang Pekerja Setia", 
        "image": "knight_of_pentacles.png", 
        "prophecy": "Ketekunan dan metodemu yang disiplin akan membuahkan hasil yang sangat stabil. Kamu adalah sosok yang paling bisa diandalkan dalam menyelesaikan tanggung jawab.", 
        "warning": "Sifat yang terlalu kaku dan enggan mencoba hal baru dapat membuatmu tertinggal oleh perubahan zaman yang sangat cepat." 
    }
];