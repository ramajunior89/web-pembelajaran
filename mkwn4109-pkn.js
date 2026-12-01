(() => {
  "use strict";

  const MODULE_INFO = {
    1: { title: "Modul 1", subtitle: "Hakikat, Tujuan & Dinamika PKn" },
    2: { title: "Modul 2", subtitle: "Warga Negara & Identitas Nasional" },
    3: { title: "Modul 3", subtitle: "Demokrasi & Hak Asasi Manusia" },
    4: { title: "Modul 4", subtitle: "Negara, Konstitusi & Penegakan Hukum" },
    5: { title: "Modul 5", subtitle: "Integrasi Nasional & Wawasan Nusantara" },
    6: { title: "Modul 6", subtitle: "Globalisasi & Ketahanan Nasional" }
  };

  /**
   * BANK SOAL LENGKAP: 120 SOAL ASLI BMP MKWN4109 MODUL 1–6
   * Format: [id, module, tf, question, [A, B, C, D], answerIndex, explanation]
   */
  const RAW_QUESTIONS = [
    // ==================== MODUL 1 (20 Soal) ====================
    ["M1-01", 1, "TF 1", "Tujuan utama dari pendidikan kewarganegaraan di Indonesia adalah ....", [
      "menghasilkan warga negara yang hanya fokus pada kepentingan pribadi",
      "mengajarkan nilai-nilai global kepada peserta didik",
      "menciptakan ahli politik terbaik bagi bangsa",
      "membentuk warga negara yang cerdas dan bertanggung jawab"
    ], 3, "PKn di Indonesia bertujuan membentuk warga negara yang cerdas (smart) serta bertanggung jawab (good citizen) dalam kehidupan berbangsa dan bernegara."],

    ["M1-02", 1, "TF 1", "Dari perspektif taksonomi ilmu pengetahuan, pendidikan kewarganegaraan berada dalam generasi ilmu pengetahuan menurut Georg Jellinek adalah generasi ....", [
      "kesatu", "kedua", "ketiga", "keempat"
    ], 3, "Dalam taksonomi ilmu pengetahuan Georg Jellinek, Pendidikan Kewarganegaraan diklasifikasikan pada generasi keempat."],

    ["M1-03", 1, "TF 1", "Empat dimensi kompetensi demokratis untuk warga negara yang dikembangkan oleh Veldhuis melalui pendidikan kewarganegaraan adalah dimensi politik dan hukum, ....", [
      "sosial, teknologi, dan budaya",
      "sosial, ekonomi, dan budaya",
      "ekonomi, agama, dan teknologi",
      "sosial, ekonomi, dan politik"
    ], 3, "Sesuai kunci BMP MKWN4109, dimensi kompetensi demokratis tersebut mencakup dimensi sosial, ekonomi, dan politik."],

    ["M1-04", 1, "TF 1", "Apa yang dimaksud dengan pendidikan kewarganegaraan dalam konteks Indonesia?", [
      "Pengajaran sejarah dunia.",
      "Pembelajaran tentang berbagai agama.",
      "Pendidikan tentang sistem ekonomi global.",
      "Proses pembentukan kebangsaan dan cinta tanah air."
    ], 3, "Dalam konteks Indonesia, PKn merupakan proses pendidikan untuk menumbuhkan rasa kebangsaan dan cinta tanah air."],

    ["M1-05", 1, "TF 1", "Perbedaan utama antara pendidikan kewarganegaraan dan citizenship education?", [
      "Pendidikan kewarganegaraan fokus pada pemerintahan, citizenship education pada masyarakat.",
      "Pendidikan kewarganegaraan hanya mempelajari sejarah, citizenship education mencakup hukum.",
      "Pendidikan kewarganegaraan lebih terkait dengan ekonomi, citizenship education dengan politik.",
      "Pendidikan kewarganegaraan hanya tentang hak warga negara, citizenship education tentang kewajiban."
    ], 0, "Pendidikan kewarganegaraan cenderung berfokus pada aspek negara dan pemerintahan, sedangkan citizenship education lebih luas mencakup kehidupan masyarakat."],

    ["M1-06", 1, "TF 1", "Tujuan utama dari pendidikan kewarganegaraan di Indonesia adalah ....", [
      "menghasilkan manusia berkepribadian asing",
      "mencetak profesional berorientasi global",
      "membentuk warga negara yang baik dan cinta tanah air",
      "meningkatkan kemampuan dalam bahasa asing"
    ], 2, "PKn diarahkan untuk membentuk warga negara yang baik, sadar hak dan kewajiban, serta mencintai tanah air Indonesia."],

    ["M1-07", 1, "TF 1", "Fokus utama mata kuliah kewarganegaraan di perguruan tinggi di antaranya adalah ....", [
      "kajian tentang perkembangan ekonomi global",
      "mempelajari sejarah dunia secara mendalam",
      "menciptakan profesional dalam bidang tertentu",
      "pembentukan warga negara yang berkepribadian Indonesia"
    ], 3, "Di perguruan tinggi, MKWN Pendidikan Kewarganegaraan berfokus membentuk sarjana/profesional yang berkepribadian Indonesia."],

    ["M1-08", 1, "TF 1", "Istilah smart and good citizen dalam pendidikan kewarganegaraan mengandung arti ....", [
      "warga negara yang memiliki pengetahuan teknis",
      "orang yang cakap dalam berbisnis",
      "warga negara yang memiliki karakter dan kecerdasan",
      "individu yang memiliki keterampilan komputer"
    ], 2, "Smart and good citizen bermakna warga negara yang memadukan kecerdasan intelektual dengan karakter moral yang baik."],

    ["M1-09", 1, "TF 1", "Apa yang diharapkan dari seorang profesional atau sarjana yang telah mendapatkan pendidikan kewarganegaraan?", [
      "Mampu berkomunikasi dalam banyak bahasa.",
      "Menguasai teknologi tinggi.",
      "Memiliki kepribadian global.",
      "Memahami Indonesia dan menjadi warga negara yang baik."
    ], 3, "Lulusan perguruan tinggi diharapkan memahami kondisi bangsanya dan berperan aktif sebagai warga negara Indonesia yang baik."],

    ["M1-10", 1, "TF 1", "Mengapa pendidikan kewarganegaraan di Indonesia dianggap penting?", [
      "Agar semua peserta didik menjadi ahli dalam bidang politik.",
      "Untuk mencetak para pemimpin nasional.",
      "Meningkatkan hubungan internasional.",
      "Membentuk warga negara yang memiliki rasa kebangsaan dan cinta tanah air."
    ], 3, "PKn penting untuk menjaga keutuhan bangsa dengan menanamkan rasa kebangsaan dan cinta tanah air kepada setiap generasi."],

    ["M1-11", 1, "TF 2", "Pendidikan kewarganegaraan di Indonesia mengalami dinamika seiring dengan perubahan rezim yang berkuasa. Di era Orde Lama, politik pendidikan diatur oleh konsep Manipol USDEK yang berarti ....", [
      "manifesto politik, ideologi, dan keamanan",
      "manajemen pendidikan dan kekuasaan",
      "manuver politik dan reformasi sosial",
      "manusia pribumi dan pengembangan keamanan"
    ], 0, "Pada masa Orde Lama, Manipol USDEK menjadi haluan politik pendidikan yang menekankan manifesto politik, ideologi, dan keamanan."],

    ["M1-12", 1, "TF 2", "Kurikulum pendidikan kewarganegaraan pada era Orde Lama bertujuan membentuk warga negara yang memiliki kesadaran sosial dan semangat revolusioner. Kurikulum ini mencakup materi seperti ....", [
      "keamanan nasional dan pertahanan",
      "sejarah dunia dan arsitektur bangsa",
      "kebebasan ekonomi dan pasar bebas",
      "sejarah perjuangan kemerdekaan"
    ], 3, "Untuk menumbuhkan semangat revolusioner dan kebangsaan, kurikulum PKn Orde Lama banyak memuat sejarah perjuangan kemerdekaan."],

    ["M1-13", 1, "TF 2", "Dalam era Orde Baru, pendidikan kewarganegaraan diarahkan untuk mempromosikan dan mengajarkan nilai-nilai apa sebagai ideologi negara?", [
      "nasionalisme dan patriotisme",
      "pluralisme dan multikulturalisme",
      "individualisme dan kapitalisme",
      "Pancasila sebagai dasar ideologis"
    ], 3, "Pada masa Orde Baru, PKn difokuskan pada pemasyarakatan Pancasila sebagai dasar ideologis tunggal bangsa."],

    ["M1-14", 1, "TF 2", "Tujuan utama pendidikan kewarganegaraan pada era reformasi di Indonesia adalah ....", [
      "mengajarkan ideologi partai politik",
      "membentuk warga negara yang taat pada rezim berkuasa",
      "meningkatkan kesadaran warga negara akan hak dan kewajiban",
      "memperkuat keamanan nasional"
    ], 2, "Era Reformasi menggeser fokus PKn agar warga negara sadar akan hak dan kewajibannya secara seimbang dalam sistem demokrasi."],

    ["M1-15", 1, "TF 2", "Apa yang dimaksud dengan \"paradigma\" dalam konteks pendidikan kewarganegaraan?", [
      "Paham politik yang mengutamakan kepentingan golongan tertentu.",
      "Skandal politik yang melibatkan tokoh pemerintahan.",
      "Pendekatan baru dalam mengajar sejarah nasional.",
      "Kerangka pemahaman dasar yang mengarahkan pendidikan kewarganegaraan."
    ], 3, "Paradigma adalah kerangka pemahaman dasar atau cara pandang yang menjadi landasan arah pelaksanaan PKn."],

    ["M1-16", 1, "TF 2", "Dampak negatif dari dominasi materi program penataran Pedoman Penghayatan dan Pengamalan Pancasila (P4) dalam pendidikan kewarganegaraan pada era Orde Baru adalah ....", [
      "meningkatkan kreativitas peserta didik",
      "meningkatkan partisipasi politik",
      "pembelajaran kewarganegaraan berjalan kaku dan indoktrinatif",
      "meningkatkan pluralisme dalam masyarakat"
    ], 2, "Dominasi P4 membuat pembelajaran PKn di era Orde Baru bersifat satu arah, kaku, dan cenderung indoktrinatif."],

    ["M1-17", 1, "TF 2", "Fokus utama pendidikan kewarganegaraan pada era reformasi di Indonesia adalah ....", [
      "penguasaan bahasa asing",
      "pembentukan karakter warga negara yang demokratis",
      "pendidikan ekonomi dan bisnis",
      "pemahaman tentang berbagai ideologi politik"
    ], 1, "PKn era Reformasi berfokus membentuk karakter warga negara yang kritis, partisipatif, dan demokratis."],

    ["M1-18", 1, "TF 2", "Apa yang dimaksud dengan paradigma bela negara pada era Reformasi?", [
      "Fokus pada pertahanan militer.",
      "Fokus pada pertahanan ekonomi.",
      "Sikap berdasar nasionalisme dan cinta tanah air.",
      "Penolakan terhadap pemerintah."
    ], 2, "Bela negara di era Reformasi tidak lagi semata-mata militeristik, melainkan diwujudkan melalui sikap nasionalisme dan cinta tanah air di berbagai bidang."],

    ["M1-19", 1, "TF 2", "Perubahan utama yang terjadi dalam pendidikan kewarganegaraan pada era Reformasi di Indonesia adalah pendidikan kewarganegaraan ....", [
      "dihapuskan dari kurikulum",
      "diubah menjadi pelajaran agama",
      "melepaskan pengaruh politik rezim",
      "hanya diajarkan di universitas"
    ], 2, "Reformasi melepaskan PKn dari alat legitimasi politik rezim penguasa menuju pendidikan demokrasi yang terbuka."],

    ["M1-20", 1, "TF 2", "Dalam konteks Orde Baru, pendidikan kewarganegaraan diarahkan untuk mempromosikan dan mengajarkan nilai-nilai ....", [
      "ekonomi global",
      "agama tertentu",
      "demokrasi liberal",
      "Pancasila sebagai ideologi negara"
    ], 3, "Pada era Orde Baru, arah utama PKn adalah menanamkan nilai-nilai Pancasila sebagai ideologi negara."],

    // ==================== MODUL 2 (20 Soal) ====================
    ["M2-01", 2, "TF 1", "Definisi negara menurut Soltau adalah ....", [
      "agensi yang mengatur masalah bersama atas nama masyarakat",
      "daerah teritorial yang diperintah oleh pejabat dan mengontrol warga negara",
      "hasil dari kontrak sosial untuk mendapatkan perlindungan",
      "badan politik yang melindungi hak-hak individu"
    ], 0, "Roger H. Soltau mendefinisikan negara sebagai agensi atau alat yang mengatur persoalan bersama atas nama masyarakat."],

    ["M2-02", 2, "TF 1", "Apa yang dimaksud dengan kewarganegaraan aktif?", [
      "Pemahaman warga negara terhadap aspek politik.",
      "Kepatuhan warga negara terhadap hukum dan aturan.",
      "Partisipasi warga negara dalam kehidupan sehari-hari.",
      "Pemberian hak dan kewajiban kepada warga negara."
    ], 2, "Kewarganegaraan aktif menekankan keterlibatan dan partisipasi nyata warga negara dalam kehidupan bermasyarakat dan bernegara sehari-hari."],

    ["M2-03", 2, "TF 1", "Undang-Undang Nomor 10 Tahun 2006 tentang Kewarganegaraan mengatur tentang kewarganegaraan ganda terbatas, artinya warga negara ....", [
      "memiliki dua identitas kewarganegaraan",
      "memutuskan memilih satu kewarganegaraan setelah 18 tahun",
      "memiliki hak untuk berpartisipasi dalam pemerintahan",
      "memiliki hak untuk meminta pelayanan dari pemerintah"
    ], 0, "Sesuai kunci BMP adalah A (memiliki dua identitas kewarganegaraan); dalam praktik hukum RI mengacu pada UU No. 12 Tahun 2006 tentang kewarganegaraan ganda terbatas bagi anak hingga usia 18 tahun."],

    ["M2-04", 2, "TF 1", "Apa perbedaan antara konsep kewarganegaraan dalam negara otokrasi dan negara demokrasi?", [
      "Dalam negara otokrasi, warga negara hanya memiliki hak sedangkan dalam negara demokrasi, warga negara hanya memiliki kewajiban.",
      "Dalam negara otokrasi, warga negara tidak memiliki hak dan kewajiban, sedangkan dalam negara demokrasi, warga negara memiliki hak dan kewajiban.",
      "Dalam negara otokrasi, warga negara dianggap sebagai subjek politik sedangkan dalam negara demokrasi, warga negara dianggap sebagai agen politik.",
      "Dalam negara otokrasi, warga negara memiliki kebebasan penuh dalam partisipasi politik sedangkan dalam negara demokrasi, warga negara hanya memiliki hak politik."
    ], 2, "Di negara otokrasi warga hanya diposisikan sebagai subjek yang tunduk pada penguasa, sedangkan di negara demokrasi warga berperan sebagai agen politik yang aktif."],

    ["M2-05", 2, "TF 1", "Apa yang dimaksud dengan hak konstitusional warga negara?", [
      "Hak yang diberikan oleh pemerintah kepada warga negara.",
      "Hak-hak yang dijamin oleh konstitusi negara.",
      "Hak khusus yang hanya dimiliki oleh warga negara tertentu.",
      "Hak yang hanya berlaku dalam bidang ekonomi."
    ], 1, "Hak konstitusional adalah hak dasar warga negara yang secara eksplisit dijamin dalam konstitusi (UUD NRI Tahun 1945)."],

    ["M2-06", 2, "TF 1", "Implikasi dari kewarganegaraan sebagai \"hubungan antara individu dan negara\" adalah ....", [
      "hak dan kewajiban hanya berlaku bagi individu",
      "individu tidak memiliki keterlibatan dalam politik negara",
      "individu memiliki tanggung jawab terhadap masyarakat global",
      "hak dan tanggung jawab tertentu melekat pada individu sebagai warga negara"
    ], 3, "Hubungan timbal balik antara individu dan negara melahirkan hak serta tanggung jawab tertentu yang melekat pada warga negara."],

    ["M2-07", 2, "TF 1", "Arti penting konsep kewarganegaraan sebagai hubungan antara individu dan negara adalah ....", [
      "memberikan hak eksklusif kepada individu",
      "menjaga kedaulatan negara",
      "menciptakan ketidaksetaraan di masyarakat",
      "menghasilkan hak dan tanggung jawab tertentu"
    ], 3, "Konsep kewarganegaraan penting karena memberikan kepastian hukum berupa hak dan tanggung jawab timbal balik antara warga dan negara."],

    ["M2-08", 2, "TF 1", "Hak-hak kewarganegaraan yang dijamin oleh Undang-Undang Dasar Negara Republik Indonesia 1945 termasuk hak untuk ....", [
      "membeli tanah tanpa batasan",
      "mendirikan perusahaan tanpa izin",
      "berpindah agama secara bebas",
      "membentuk pasukan militer pribadi"
    ], 2, "UUD NRI 1945 (Pasal 28E dan Pasal 29) menjamin kebebasan setiap warga negara untuk memeluk agama dan beribadat menurut kepercayaannya."],

    ["M2-09", 2, "TF 1", "Kewajiban negara dalam pemenuhan hak konstitusional dan hak legal warga negara masih menghadapi kendala, terutama dalam hal ....", [
      "pemberian akses tanpa batas ke internet",
      "penegakan hukum bagi masyarakat kecil",
      "pembangunan infrastruktur ekonomi",
      "pengakuan hak-hak pribadi"
    ], 1, "Salah satu tantangan utama pemenuhan hak warga negara di Indonesia adalah keadilan dan penegakan hukum yang setara bagi masyarakat kecil."],

    ["M2-10", 2, "TF 1", "Apa yang dimaksud dengan kewarganegaraan sebagai keanggotaan pasif individu di negara-bangsa?", [
      "Kewarganegaraan sebagai agen politik.",
      "Kewarganegaraan sebagai praktik.",
      "Kewarganegaraan aktif.",
      "Kewarganegaraan sebagai status legal."
    ], 3, "Keanggotaan pasif merujuk pada kewarganegaraan semata-mata sebagai status hukum/legal yang diakui oleh negara."],

    ["M2-11", 2, "TF 2", "Arti kata identity dalam bahasa Inggris yang berkaitan dengan individu atau sesuatu berupa ....", [
      "karakteristik fisik",
      "tanda-tanda alam",
      "kekayaan materi",
      "jati diri yang membedakan"
    ], 3, "Identity berarti jati diri atau ciri khas yang membedakan suatu individu maupun bangsa dari yang lainnya."],

    ["M2-12", 2, "TF 2", "Pemersatu identitas nasional dalam suatu negara di antaranya adalah ....", [
      "kesamaan fisik individu",
      "kesetiaan pada agama resmi",
      "keinginan untuk menjadi terkenal",
      "nilai-nilai dan kesamaan-kesamaan budaya, agama, dan bahasa"
    ], 3, "Identitas nasional dipersatukan oleh nilai-nilai luhur serta kesamaan sejarah, budaya, agama, dan bahasa."],

    ["M2-13", 2, "TF 2", "Faktor yang membentuk identitas nasional Indonesia adalah ....", [
      "kesamaan genetik dalam kelompok suku",
      "kesamaan dalam kemajuan ekonomi",
      "kedekatan geografis dengan negara lain",
      "sejarah, budaya, dan keinginan bersatu"
    ], 3, "Identitas nasional Indonesia terbentuk dari pengalaman sejarah bersama, kekayaan budaya, dan tekad kuat untuk bersatu."],

    ["M2-14", 2, "TF 2", "Identitas nasional bersifat terbuka dan dapat berubah seiring waktu karena ....", [
      "terdapat norma dan dogma yang mengikatnya",
      "agar tidak relevan dengan perkembangan masyarakat",
      "supaya lebih mudah diterima oleh masyarakat internasional",
      "agar tetap relevan dan fungsional dalam perkembangan masyarakat yang terus berubah"
    ], 3, "Sifat terbuka dan dinamis menjaga agar identitas nasional tetap relevan serta fungsional mengikuti perkembangan masyarakat."],

    ["M2-15", 2, "TF 2", "Bhinneka Tunggal Ika memiliki arti ....", [
      "bendera negara Indonesia",
      "bahasa nasional Indonesia",
      "lambang negara Indonesia",
      "moto nasional Indonesia"
    ], 3, "Bhinneka Tunggal Ika adalah semboyan/moto nasional Indonesia yang bermakna berbeda-beda tetapi tetap satu jua."],

    ["M2-16", 2, "TF 2", "Fungsi utama bahasa Indonesia dalam pergaulan nasional adalah ....", [
      "alat komunikasi nasional",
      "lambang kebanggaan",
      "perekat persatuan",
      "simbol identitas"
    ], 0, "Dalam pergaulan nasional lintas daerah dan suku, fungsi utama bahasa Indonesia adalah sebagai alat komunikasi nasional."],

    ["M2-17", 2, "TF 2", "Lambang negara burung Garuda memiliki bulu ekor sebanyak ....", [
      "5", "8", "17", "19"
    ], 3, "Sesuai kunci jawaban resmi BMP adalah D (19) yang merujuk pada bulu pangkal ekor, sedangkan bulu ekor sendiri secara historis berjumlah 8 helai melambangkan bulan Agustus."],

    ["M2-18", 2, "TF 2", "Lirik \"marilah kita mendoa, Indonesia bahagia\" dalam lagu kebangsaan \"Indonesia Raya\" terdapat pada stanza ....", [
      "pertama", "kedua", "ketiga", "keempat"
    ], 2, "Lagu kebangsaan Indonesia Raya terdiri dari 3 stanza; sesuai kunci BMP, lirik tersebut terdapat pada stanza ketiga."],

    ["M2-19", 2, "TF 2", "Bahasa Indonesia memiliki peran penting dalam kehidupan bangsa Indonesia sebagai ....", [
      "kekuatan dan kemegahan",
      "fungsi dalam dunia pendidikan",
      "menjaga perjuangan bangsa",
      "merepresentasikan keragaman budaya"
    ], 3, "Sesuai kunci BMP, bahasa Indonesia berperan penting sebagai identitas yang merepresentasikan dan mewadahi keragaman budaya bangsa."],

    ["M2-20", 2, "TF 2", "Identitas nasional membantu membangun hubungan internasional yang baik karena ....", [
      "mengurangi kebutuhan akan simbol-simbol nasional",
      "menghilangkan perbedaan budaya antara negara-negara",
      "menciptakan hubungan internasional yang seimbang",
      "menciptakan rasa hormat dan pengertian antar negara"
    ], 3, "Identitas nasional yang kuat dan jelas menumbuhkan rasa saling menghormati dan pengertian dalam pergaulan antarnegara."],

    // ==================== MODUL 3 (20 Soal) ====================
    ["M3-01", 3, "TF 1", "Makna kata \"demokrasi\" menurut asal katanya adalah pemerintahan ....", [
      "yang otoriter", "oleh pemerintah", "oleh rakyat", "oleh aristokrat"
    ], 2, "Demokrasi berasal dari bahasa Yunani demos (rakyat) dan kratos (kekuasaan/pemerintahan), yang berarti pemerintahan oleh rakyat."],

    ["M3-02", 3, "TF 1", "Tokoh yang menggambarkan demokrasi sebagai pemerintahan dari rakyat, oleh rakyat, dan untuk rakyat adalah ....", [
      "Alexis de Tocqueville", "Robert Dahl", "Amartya Sen", "Abraham Lincoln"
    ], 3, "Abraham Lincoln mempopulerkan definisi demokrasi sebagai government of the people, by the people, for the people."],

    ["M3-03", 3, "TF 1", "Ciri-ciri demokrasi prosedural menurut definisi Robert Dahl di antaranya adalah ....", [
      "hak untuk menantang petahana",
      "perlindungan terhadap kebebasan berekspresi",
      "partisipasi universal",
      "perlindungan hak sosial dan ekonomi"
    ], 0, "Demokrasi prosedural menekankan kontestasi politik yang adil, termasuk hak oposisi untuk menantang petahana."],

    ["M3-04", 3, "TF 1", "Demokrasi dianggap penting bagi masyarakat dan warga negara karena ....", [
      "menghapus semua aturan sosial",
      "memungkinkan pemerintah untuk bertindak sewenang-wenang",
      "memberikan warga hak untuk menghancurkan pemerintah",
      "memungkinkan warga untuk menentukan arah kebijakan negara"
    ], 3, "Melalui demokrasi, warga negara memiliki hak konstitusional untuk berpartisipasi menentukan arah kebijakan negara."],

    ["M3-05", 3, "TF 1", "Demokrasi pertama kali muncul pada abad ke-5 SM di ....", [
      "Romawi Kuno", "Athena", "India Kuno", "Mesir Kuno"
    ], 1, "Praktik demokrasi langsung pertama kali lahir di negara-kota (polis) Athena, Yunani Kuno pada abad ke-5 SM."],

    ["M3-06", 3, "TF 1", "Salah satu dampak utama gelombang ketiga demokrasi adalah ....", [
      "masa stagnasi",
      "perubahan struktural global",
      "munculnya otoritarianisme",
      "meningkatnya partisipasi publik"
    ], 3, "Gelombang ketiga demokrasi mendorong transisi banyak negara menuju sistem demokratis yang ditandai meningkatnya partisipasi publik."],

    ["M3-07", 3, "TF 1", "Karakteristik utama dari Demokrasi Terpimpin pada masa Orde Lama di Indonesia adalah ....", [
      "sentralisasi kekuasaan pemerintah",
      "kebebasan politik yang luas",
      "partai politik yang kuat",
      "partisipasi politik yang aktif"
    ], 0, "Demokrasi Terpimpin pada era Orde Lama ditandai oleh sentralisasi kekuasaan yang kuat pada pemerintah pusat/presiden."],

    ["M3-08", 3, "TF 1", "Salah satu hasil reformasi politik di Indonesia setelah jatuhnya rezim Soeharto adalah ....", [
      "pemberantasan korupsi",
      "sentralisasi kekuasaan",
      "pembatasan kebebasan pers",
      "kekuasaan militer yang lebih besar"
    ], 0, "Reformasi 1998 menjadikan pemberantasan korupsi sebagai agenda prioritas, antara lain dengan dibentuknya KPK."],

    ["M3-09", 3, "TF 1", "Desentralisasi dalam konteks reformasi politik Indonesia yakni ....", [
      "sentralisasi kekuasaan pemerintah pusat",
      "pembentukan partai politik baru",
      "pemekaran wilayah",
      "otonomi daerah yang sangat terbatas"
    ], 2, "Sesuai kunci BMP, pelaksanaan desentralisasi dan otonomi daerah di era Reformasi di antaranya ditandai dengan pemekaran wilayah."],

    ["M3-10", 3, "TF 1", "Pada tahun 1998, Presiden Soeharto mengundurkan diri setelah tekanan dari ....", [
      "Revolusi Nasional Indonesia",
      "Konferensi Asia Afrika",
      "Gerakan Non-Blok",
      "Gerakan Reformasi"
    ], 3, "Krisis multidimensi dan gelombang tuntutan Gerakan Reformasi 1998 mendorong pengunduran diri Presiden Soeharto."],

    ["M3-11", 3, "TF 2", "Hak asasi manusia merupakan hak-hak yang ....", [
      "diberikan oleh negara",
      "diberikan oleh masyarakat",
      "diberikan oleh hukum positif",
      "melekat pada manusia karena martabatnya"
    ], 3, "HAM adalah hak dasar yang melekat secara kodrati pada setiap manusia semata-mata karena harkat dan martabat kemanusiaannya."],

    ["M3-12", 3, "TF 2", "Hak asasi manusia dianggap universal karena hak-hak itu ....", [
      "diberikan oleh negara",
      "terkait dengan ras dan budaya",
      "sudah termasuk dalam kemanusiaan setiap orang",
      "berdasarkan agama"
    ], 2, "Sifat universal berarti HAM berlaku bagi setiap orang di seluruh dunia tanpa memandang ras, suku, agama, atau kebangsaan."],

    ["M3-13", 3, "TF 2", "Maksud dengan hak asasi manusia yang \"melekat\" atau \"inheren\" adalah hak-hak yang ....", [
      "bisa dicabut oleh pemerintah",
      "diberikan oleh organisasi kekuasaan",
      "diberikan oleh masyarakat",
      "melekat pada setiap orang sejak lahir"
    ], 3, "Inheren berarti HAM sudah melekat pada diri setiap manusia sejak lahir, bukan pemberian penguasa dan tidak dapat dicabut semena-mena."],

    ["M3-14", 3, "TF 2", "Pemberi hak asasi manusia adalah ....", [
      "negara", "masyarakat", "organisasi internasional", "Tuhan Yang Maha Esa"
    ], 3, "HAM merupakan anugerah Tuhan Yang Maha Esa kepada manusia; negara hanya berkewajiban mengakui, melindungi, dan memenuhinya."],

    ["M3-15", 3, "TF 2", "Generasi pertama hak asasi manusia adalah hak-hak ....", [
      "ekonomi, sosial, dan budaya",
      "politik dan sipil",
      "yang melekat pada manusia sejak lahir",
      "yang berasal dari tuntutan untuk melepaskan diri dari absolutisme negara"
    ], 1, "Generasi pertama HAM mencakup hak-hak sipil dan politik, seperti hak hidup, kebebasan berpendapat, dan hak memilih."],

    ["M3-16", 3, "TF 2", "Universal Declaration of Human Rights (Deklarasi Universal Hak Asasi Manusia) diterima pada tahun ....", [
      "1776", "1789", "1945", "1948"
    ], 3, "Deklarasi Universal Hak Asasi Manusia (UDHR/DUHAM) disahkan oleh Majelis Umum PBB pada 10 Desember 1948."],

    ["M3-17", 3, "TF 2", "Pencapaian dengan diterimanya Universal Declaration of Human Rights adalah ....", [
      "penandatanganan perjanjian internasional",
      "penjajahan oleh negara-negara Eropa",
      "peningkatan ketidaksetaraan di dunia",
      "perlindungan hak asasi manusia di seluruh dunia"
    ], 3, "UDHR menjadi tonggak standar global bagi pengakuan dan perlindungan hak asasi manusia di seluruh dunia."],

    ["M3-18", 3, "TF 2", "Pandangan Islam terhadap hak asasi manusia adalah Islam ....", [
      "tidak mengakui hak asasi manusia",
      "menganggap manusia tidak memiliki hak-hak tertentu",
      "menghormati hak asasi manusia dan memandangnya sebagai anugerah Tuhan",
      "hanya mengakui hak asasi manusia untuk muslim saja"
    ], 2, "Islam sangat menghormati martabat manusia dan memandang hak asasi manusia sebagai anugerah dari Tuhan Yang Maha Esa."],

    ["M3-19", 3, "TF 2", "UUD 1945 awalnya tidak memuat banyak ketentuan tentang hak asasi manusia karena ....", [
      "para penyusun UUD 1945 tidak tahu tentang hak asasi manusia",
      "UUD 1945 disusun sebelum adanya Universal Declaration of Human Rights",
      "para penyusun UUD 1945 tidak peduli dengan hak asasi manusia",
      "UUD 1945 hanya berlaku untuk warga negara Indonesia"
    ], 1, "UUD 1945 disahkan pada Agustus 1945, tiga tahun lebih awal sebelum lahirnya Deklarasi Universal HAM PBB tahun 1948."],

    ["M3-20", 3, "TF 2", "Hubungan antara Pancasila dan hak asasi manusia di Indonesia adalah Pancasila ....", [
      "bertentangan dengan hak asasi manusia",
      "tidak ada hubungannya dengan hak asasi manusia",
      "mencakup prinsip-prinsip hak asasi manusia",
      "hanya berlaku untuk warga negara Indonesia"
    ], 2, "Kelima sila Pancasila—terutama sila Kemanusiaan yang Adil dan Beradab—selaras dan mencakup prinsip-prinsip HAM."],

    // ==================== MODUL 4 (20 Soal) ====================
    ["M4-01", 4, "TF 1", "Max Weber mendefinisikan negara sebagai ....", [
      "komunitas manusia yang memiliki tujuan mencapai kebaikan bersama",
      "alat untuk melindungi hak-hak asasi manusia",
      "entitas dengan supremasi dalam pelaksanaan hukum",
      "komunitas manusia yang memiliki kekuatan fisik yang sah dalam suatu wilayah"
    ], 3, "Menurut Max Weber, negara adalah komunitas manusia yang memiliki monopoli penggunaan kekuatan fisik yang sah dalam suatu wilayah tertentu."],

    ["M4-02", 4, "TF 1", "Tokoh yang mendefinisikan negara sebagai kontrak sosial antara warga negara dan pemerintah adalah ....", [
      "Max Weber", "Thomas Hobbes", "John Locke", "Jean-Jacques Rousseau"
    ], 2, "Sesuai BMP MKWN4109, John Locke memandang negara lahir dari kontrak sosial antara warga negara dan pemerintah untuk melindungi hak alamiah."],

    ["M4-03", 4, "TF 1", "Tugas utama negara dalam konsep Montesquieu adalah ....", [
      "membuat undang-undang",
      "melaksanakan undang-undang",
      "menyusun konstitusi",
      "mengurusi urusan luar negeri"
    ], 0, "Dalam ajaran Trias Politica Montesquieu, fungsi legislatif (membuat undang-undang) menjadi fondasi utama kekuasaan negara."],

    ["M4-04", 4, "TF 1", "Unsur-unsur pembentuk negara menurut Montevideo Convention adalah ....", [
      "pemerintah, tentara, dan wilayah",
      "penduduk yang tetap, wilayah tertentu, dan pemerintah",
      "kesadaran diri, penentangan terhadap penjajahan, dan suatu komunitas manusia",
      "kekuatan fisik yang sah dalam suatu komunitas manusia"
    ], 1, "Konvensi Montevideo 1933 menetapkan unsur negara meliputi penduduk tetap, wilayah tertentu, pemerintah, dan kemampuan menjalin hubungan internasional."],

    ["M4-05", 4, "TF 1", "Pengertian negara hukum adalah negara ....", [
      "dengan pemerintahan yang tidak tunduk pada hukum",
      "dengan supremasi dalam pelaksanaan hukum",
      "yang tidak memiliki hukum",
      "yang berkuasa berdasarkan hukum"
    ], 3, "Negara hukum (rechtsstaat/rule of law) adalah negara yang penyelenggaraan kekuasaannya didasarkan pada hukum, bukan kekuasaan semata."],

    ["M4-06", 4, "TF 1", "Konstitusi adalah \"dokumen yang disebutnya kontrak sosial\" merupakan pandangan dari ....", [
      "John Locke", "Thomas Hobbes", "Jean-Jacques Rousseau", "Montesquieu"
    ], 0, "Sesuai kunci BMP, John Locke memandang konstitusi sebagai dokumen kontrak sosial yang membatasi kekuasaan dan melindungi hak warga."],

    ["M4-07", 4, "TF 1", "Konstitusi yang tidak tersusun dalam satu dokumen tertulis disebut konstitusi ....", [
      "tidak tertulis", "tertulis", "fleksibel", "de facto"
    ], 0, "Konstitusi tidak tertulis (unwritten constitution) tidak terkodifikasi dalam satu naskah tunggal, melainkan tersebar dalam konvensi dan undang-undang (contoh: Inggris)."],

    ["M4-08", 4, "TF 1", "Negara pertama yang menyusun konstitusi tertulis dalam satu dokumen adalah ....", [
      "Prancis", "Inggris", "Jerman", "Amerika Serikat"
    ], 3, "Amerika Serikat (1787) merupakan negara pertama di dunia yang menyusun konstitusi tertulis modern dalam satu dokumen."],

    ["M4-09", 4, "TF 1", "Salah satu alasan utama perubahan UUD 1945 adalah untuk ....", [
      "membatasi kekuasaan presiden",
      "meningkatkan peran MPR",
      "memperluas hak asasi manusia",
      "mempertegas sistem parlementer"
    ], 0, "Amandemen UUD 1945 (1999–2002) bertujuan membatasi kekuasaan presiden yang sebelumnya terlalu dominan (executive heavy)."],

    ["M4-10", 4, "TF 1", "Perubahan UUD 1945 dilakukan melalui naskah addendum yang ....", [
      "menggantikan naskah asli",
      "terpisah dari naskah asli",
      "dihapuskan dari naskah asli",
      "diposisikan di antara paragraf naskah asli"
    ], 3, "Sesuai kunci BMP MKWN4109, teknik addendum menempatkan naskah perubahan berdampingan/diposisikan bersama naskah asli tanpa menghapus Pembukaan."],

    ["M4-11", 4, "TF 2", "Ciri khas negara hukum menurut pandangan Max Weber adalah ....", [
      "kebebasan sipil",
      "perlindungan konsumen",
      "supremasi hukum",
      "pemisahan kekuasaan"
    ], 2, "Menurut Max Weber, ciri utama negara hukum adalah supremasi hukum di mana hukum menjadi otoritas tertinggi yang mengikat semua pihak."],

    ["M4-12", 4, "TF 2", "Sistem hukum di dunia dibagi ke dalam dua sistem besar, yakni Anglo-Saxon dan Eropa kontinental. Sistem hukum Anglo-Saxon merupakan sistem hukum ....", [
      "berdasarkan preseden",
      "berdasarkan undang-undang tertulis",
      "berdasarkan kode Romawi",
      "dengan peradilan administrasi"
    ], 0, "Sistem Anglo-Saxon (Common Law) bertumpu pada preseden atau putusan hakim terdahulu (yurisprudensi) sebagai sumber hukum utama."],

    ["M4-13", 4, "TF 2", "Dalam sistem hukum kontinental, interpretasi hukum lebih fokus pada ....", [
      "pengembangan hukum melalui penafsiran kasus",
      "penafsiran kasus dan penerapan hukum yang ada",
      "perlindungan hak sosial",
      "supremasi konstitusi"
    ], 1, "Sistem Eropa Kontinental (Civil Law) berfokus pada penafsiran kasus untuk menerapkan peraturan perundang-undangan tertulis yang sudah ada."],

    ["M4-14", 4, "TF 2", "Dalam negara hukum otoriter, hukum digunakan untuk ....", [
      "melindungi hak asasi manusia secara penuh",
      "mempertahankan kekuasaan pemerintah",
      "menjaga supremasi hukum",
      "mengurangi kekuatan hukum"
    ], 1, "Di negara otoriter, hukum kerap dijadikan alat legitimasi untuk mempertahankan kekuasaan rezim pemerintah."],

    ["M4-15", 4, "TF 2", "Penegakan hukum sangat penting dalam masyarakat karena untuk ....", [
      "meningkatkan ketertiban dan kepastian hukum",
      "mengurangi kekuatan hukum",
      "meningkatkan kepatuhan masyarakat terhadap hukum",
      "menegakkan keadilan semata"
    ], 0, "Penegakan hukum yang konsisten menjamin terciptanya ketertiban sosial dan kepastian hukum bagi seluruh warga negara."],

    ["M4-16", 4, "TF 2", "Perbedaan utama antara sistem Anglo-Saxon (common law) dan sistem Eropa kontinental (civil law) adalah ....", [
      "pengaruh Romawi",
      "cara penegakan hukum",
      "sumber hukum",
      "proses pembentukan hukum"
    ], 3, "Sesuai kunci BMP, perbedaan mendasar keduanya terletak pada proses pembentukan hukum (kodifikasi legislatif pada civil law vs putusan hakim pada common law)."],

    ["M4-17", 4, "TF 2", "Hukum formal dimaknai sebagai hukum yang ....", [
      "mengatur hubungan antara individu",
      "mengatur menerapkan peraturan hukum materiel",
      "mencerminkan keadilan",
      "berfokus pada hukuman"
    ], 1, "Hukum formal (hukum acara) adalah seperangkat aturan yang mengatur tata cara menegakkan dan menerapkan hukum materiel."],

    ["M4-18", 4, "TF 2", "Wewenang untuk memeriksa perkara perdata dan pidana di tingkat pertama dalam sistem peradilan umum di Indonesia dimiliki oleh ....", [
      "hakim agung", "pengadilan tinggi", "pengadilan negeri", "kejaksaan"
    ], 2, "Pengadilan Negeri berwenang memeriksa dan memutus perkara perdata serta pidana pada tingkat pertama (banding di Pengadilan Tinggi, kasasi di MA)."],

    ["M4-19", 4, "TF 2", "Kejaksaan memiliki kewenangan dalam ....", [
      "menyelidiki dan menyidik tindak pidana",
      "menyelenggarakan pernikahan",
      "menciptakan undang-undang baru",
      "pemilihan umum yang adil"
    ], 0, "Sesuai kunci BMP, kejaksaan berperan dalam penegakan hukum pidana, termasuk penuntutan serta penyidikan tindak pidana tertentu (seperti korupsi)."],

    ["M4-20", 4, "TF 2", "Peran penasehat hukum dalam penegakan hukum di Indonesia adalah ....", [
      "menerapkan hukum",
      "menggantikan hakim",
      "mengevaluasi kasus",
      "memberikan bantuan hukum"
    ], 3, "Penasehat hukum (advokat) bertugas memberikan bantuan dan pendampingan hukum agar hak-hak hukum klien terlindungi secara adil."],

    // ==================== MODUL 5 (20 Soal) ====================
    ["M5-01", 5, "TF 1", "Apa yang dimaksud dengan integrasi nasional?", [
      "Keberagaman budaya dalam suatu negara.",
      "Pemisahan antara berbagai kelompok etnis.",
      "Usaha untuk memperkokoh persatuan dan kesatuan dalam suatu negara.",
      "Pemberian kewenangan penuh kepada pemerintah daerah."
    ], 2, "Integrasi nasional adalah upaya menyatukan berbagai kelompok budaya, suku, agama, dan daerah guna memperkokoh persatuan dan kesatuan bangsa."],

    ["M5-02", 5, "TF 1", "Mana dari berikut ini bukan tujuan dari integrasi nasional?", [
      "Mempertahankan stabilitas dan perdamaian.",
      "Meningkatkan keragaman budaya.",
      "Meningkatkan pembangunan negara.",
      "Menghadapi tantangan internal dan eksternal secara efektif."
    ], 1, "Keragaman budaya adalah realitas sosial yang sudah ada; tujuan integrasi nasional adalah menjaga stabilitas, pembangunan, dan ketahanan bangsa."],

    ["M5-03", 5, "TF 1", "Apa yang dimaksud dengan toleransi dalam konteks integrasi nasional?", [
      "Menolak perbedaan dan konflik.",
      "Menghindari perbedaan budaya.",
      "Menghormati dan menerima perbedaan dalam pandangan dan kepercayaan.",
      "Menjauhi keberagaman budaya."
    ], 2, "Toleransi adalah sikap saling menghormati dan menerima perbedaan pandangan, budaya, serta kepercayaan demi kerukunan bersama."],

    ["M5-04", 5, "TF 1", "Apa peran media dalam mendukung integrasi nasional?", [
      "Menciptakan konflik antara kelompok etnis.",
      "Menjaga perbedaan budaya.",
      "Menyebarkan informasi yang mendukung pemahaman dan toleransi terhadap keberagaman budaya.",
      "Memperkuat identitas nasional tanpa menghormati perbedaan budaya."
    ], 2, "Media berperan positif membangun integrasi dengan menyebarkan informasi edukatif yang menumbuhkan toleransi dan pemahaman lintas budaya."],

    ["M5-05", 5, "TF 1", "Apa yang dimaksud dengan \"Bhinneka Tunggal Ika\" dalam konteks integrasi nasional Indonesia?", [
      "Moto yang mengutamakan keberagaman budaya.",
      "Prinsip pemisahan antara kelompok suku.",
      "Pemahaman tentang keragaman agama.",
      "Moto yang berarti \"berbeda-beda tetapi tetap satu.\""
    ], 3, "Bhinneka Tunggal Ika adalah semboyan pemersatu bangsa Indonesia yang berarti berbeda-beda tetapi tetap satu kesatuan."],

    ["M5-06", 5, "TF 1", "Apa manfaat dari pendidikan multikultural dalam mendukung integrasi nasional?", [
      "Meningkatkan konflik antarkelompok budaya.",
      "Mempertahankan isolasi antara kelompok suku.",
      "Mengajarkan toleransi dan pemahaman terhadap berbagai budaya.",
      "Menjauhkan masyarakat dari keberagaman budaya."
    ], 2, "Pendidikan multikultural menanamkan sikap terbuka, toleran, dan saling memahami antarberbagai kelompok budaya."],

    ["M5-07", 5, "TF 1", "Apa yang dimaksud dengan \"gotong royong\" dalam konteks integrasi nasional?", [
      "Konflik antara berbagai suku.",
      "Kekuasaan pusat dalam mengatur pemerintahan.",
      "Budaya saling membantu dan bekerja bersama untuk mencapai tujuan bersama.",
      "Pembagian kewenangan penuh kepada pemerintah daerah."
    ], 2, "Gotong royong adalah nilai luhur kerja sama dan tolong-menolong antarkelompok masyarakat untuk mencapai tujuan bersama."],

    ["M5-08", 5, "TF 1", "Mengapa pemahaman tentang sejarah nasional penting dalam integrasi nasional?", [
      "Untuk menghidupkan kembali konflik masa lalu.",
      "Untuk melupakan akar budaya suatu negara.",
      "Untuk memupuk rasa cinta tanah air dan identitas nasional yang kuat.",
      "Agar masyarakat tidak tahu tentang perjalanan negara mereka."
    ], 2, "Memahami sejarah perjuangan bersama menumbuhkan kesadaran senasib sepenanggungan, cinta tanah air, dan identitas nasional."],

    ["M5-09", 5, "TF 1", "Apa perbedaan antara integrasi nasional dan desentralisasi?", [
      "Integrasi nasional adalah usaha memperkuat persatuan sedangkan desentralisasi adalah pemberian kewenangan kepada pemerintah daerah.",
      "Integrasi nasional adalah pemisahan kelompok budaya sedangkan desentralisasi adalah pembagian kewenangan kepada pemerintah pusat.",
      "Integrasi nasional adalah usaha memperkuat desentralisasi sedangkan desentralisasi adalah usaha memperkuat integrasi nasional.",
      "Integrasi nasional dan desentralisasi memiliki makna yang sama."
    ], 0, "Integrasi nasional berfokus pada penguatan persatuan bangsa, sedangkan desentralisasi adalah pelimpahan kewenangan dari pusat ke daerah."],

    ["M5-10", 5, "TF 1", "Apa peran keragaman budaya dalam integrasi nasional?", [
      "Menciptakan konflik dan ketidakamanan.",
      "Menghambat pembangunan nasional.",
      "Meningkatkan persatuan dan kesatuan dengan merangkul keberagaman.",
      "Tidak memiliki dampak pada integrasi nasional."
    ], 2, "Keragaman budaya menjadi kekayaan sosial yang memperkuat persatuan bangsa apabila dikelola dengan sikap saling merangkul."],

    ["M5-11", 5, "TF 2", "Implementasi wawasan nusantara dalam kehidupan politik akan menciptakan iklim penyelenggaraan negara yang sehat dan dinamis. Hal tersebut tampak dalam ....", [
      "pengelolaan sumber daya alam yang memperhatikan kebutuhan masyarakat antardaerah secara timbal balik serta kelestarian sumber daya alam itu sendiri",
      "menciptakan kehidupan masyarakat dan bangsa yang rukun dan bersatu tanpa membeda-bedakan suku, asal usul darah, agama atau kepercayaan, serta golongan berdasarkan status sosialnya",
      "pemerintah yang kuat, aspiratif, dan terpercaya yang dibangun sebagai penjelmaan kedaulatan rakyat",
      "menumbuhkembangkan kesadaran cinta tanah air dan bangsa, yang lebih lanjut akan membentuk sikap bela negara pada setiap warga negara Indonesia"
    ], 2, "Dalam kehidupan politik, wawasan nusantara diwujudkan melalui pemerintahan yang kuat, aspiratif, dan dipercaya sebagai penjelmaan kedaulatan rakyat."],

    ["M5-12", 5, "TF 2", "Sumber daya alam harus diolah atau dimanfaatkan dengan berprinsip atau asas lestari dalam ....", [
      "sumber daya alam yang dikelola atau dimanfaatkan harus benar-benar menciptakan kemakmuran dan kesejahteraan rakyat",
      "pengolahan sumber daya alam tidak boleh menimbulkan kerusakan lingkungan",
      "hasil-hasil sumber daya alam harus bisa bersaing dengan sumber alam negara lain",
      "pengelolaan sumber daya alam tidak berkelanjutan dan tidak berwawasan lingkungan"
    ], 1, "Asas lestari menuntut pengelolaan sumber daya alam dilakukan secara berkelanjutan tanpa menimbulkan kerusakan lingkungan hidup."],

    ["M5-13", 5, "TF 2", "Semangat nasionalisme dan keberadaan jiwa tercermin dalam sikap ....", [
      "mendukung westernisasi",
      "suka melancong ke luar negeri",
      "bertindak sopan santun terhadap wisatawan mancanegara",
      "cinta dan bangga menggunakan produksi bangsa sendiri"
    ], 3, "Mencintai dan bangga memakai produk dalam negeri merupakan wujud nyata semangat nasionalisme di bidang ekonomi dan budaya."],

    ["M5-14", 5, "TF 2", "Segi positif dari pertambahan penduduk tampak dalam ....", [
      "eksploitasi sumber daya alam",
      "persaingan memperoleh kebutuhan primer semakin ketat",
      "kebutuhan hidup sehari-hari semakin meningkat",
      "pertambahan angkatan kerja dan tenaga kerja"
    ], 3, "Jika diimbangi kualitas pendidikan yang baik, pertambahan penduduk memberi bonus demografi berupa bertambahnya angkatan dan tenaga kerja."],

    ["M5-15", 5, "TF 2", "Adanya koordinasi, saling pengertian yang didasarkan atas kesetaraan sehingga kerja kelompok, baik kelompok kecil maupun besar dapat mencapai sinergi yang lebih baik merupakan salah satu asas wawasan nusantara dalam nilai ....", [
      "kepentingan bersama", "kerja sama", "keadilan", "solidaritas"
    ], 1, "Koordinasi dan saling pengertian atas dasar kesetaraan untuk membangun sinergi merupakan makna asas kerja sama dalam Wawasan Nusantara."],

    ["M5-16", 5, "TF 2", "Pernyataan yang tepat mengenai hubungan antara gatra ideologi dengan gatra politik, ekonomi, sosial budaya, pertahanan dan keamanan yaitu ....", [
      "kehidupan ekonomi yang tumbuh mantap dan merata, akan meyakinkan kebenaran ideologi yang dianut, mendinamiskan kehidupan politik dan perkembangan sosial budaya serta mendukung perkembangan pertahanan dan keamanan",
      "ideologi merupakan nilai penentu bagi kehidupan nasional yang meliputi seluruh gatra dalam pancagatra dalam memelihara kelangsungan hidup bangsa dan pencapaian tujuan nasional",
      "kehidupan politik yang mantap dan dinamis menjalankan kebenaran ideologi memberikan iklim yang kondusif untuk pengembangan ekonomi, sosial, budaya, pertahanan dan keamanan",
      "kondisi kehidupan pertahanan dan keamanan yang stabil dan dinamis akan meyakinkan kebenaran ideologi, memberikan iklim yang kondusif untuk pengembangan kehidupan politik, ekonomi dan sosial budaya"
    ], 1, "Ideologi (Pancasila) berkedudukan sebagai nilai penentu dan pemersatu bagi seluruh gatra dalam Pancagatra demi kelangsungan hidup bangsa."],

    ["M5-17", 5, "TF 2", "Aspirasi bangsa yang berkembang di masyarakat dan cita-cita serta tujuan nasional yang terdapat dalam pembukaan UUD 1945 merupakan salah satu unsur dasar wawasan nusantara dalam ....", [
      "wadah", "isi", "tata laku", "tujuan"
    ], 1, "Unsur dasar Wawasan Nusantara terdiri dari Wadah (wilayah/negara RI), Isi (aspirasi dan cita-cita Pembukaan UUD 1945), dan Tata Laku."],

    ["M5-18", 5, "TF 2", "Sebagai politik kewilayahan, wawasan nusantara mempunyai sifat manunggal dan utuh menyeluruh. Wawasan nusantara bersifat manunggal artinya ....", [
      "menjadikan wilayah nusantara dan rakyat Indonesia sebagai satu kesatuan yang utuh dan bulat",
      "masyarakat Indonesia tidak dapat dipecah-pecah oleh kekuatan apa pun sesuai dengan asas satu nusa, satu bangsa, dan satu bahasa persatuan",
      "mendorong terciptanya keserasian dan keseimbangan yang dinamis dalam segenap aspek kehidupan, baik aspek alamiah maupun aspek sosial",
      "persatuan dan kesatuan Indonesia tidak akan terwujud selama masih ada perbedaan"
    ], 2, "Sifat manunggal dalam Wawasan Nusantara berarti mendorong keserasian dan keseimbangan yang dinamis antara aspek alamiah (Trigatra) dan aspek sosial (Pancagatra)."],

    ["M5-19", 5, "TF 2", "Keberhasilan pemerintahan menangani berbagai pergolakan di daerah yang akan memisahkan diri dari NKRI berdampak positif untuk memperkuat ....", [
      "budaya nasional", "ekonomi nasional", "anggaran nasional", "integrasi nasional"
    ], 3, "Penanganan ancaman separatisme secara tepat menjaga keutuhan wilayah NKRI dan memperkokoh integrasi nasional."],

    ["M5-20", 5, "TF 2", "Asas solidaritas di antaranya menurut wawasan nusantara ....", [
      "tercapainya kesejahteraan dan rasa aman",
      "kesesuaian pembagian hasil dengan adil",
      "diperlukan kerja sama, mau memberi, dan berkorban bagi orang lain tanpa meninggalkan ciri dan karakter budaya masing-masing",
      "saling pengertian yang didasarkan atas kesehatan"
    ], 2, "Asas solidaritas menekankan sikap setia kawan, mau memberi, dan berkorban demi sesama tanpa menghapus ciri khas budaya masing-masing."],

    // ==================== MODUL 6 (20 Soal) ====================
    ["M6-01", 6, "TF 1", "Apa pengertian dari globalisasi?", [
      "Proses isolasi negara-negara dari interaksi internasional.",
      "Pembatasan pertukaran budaya antara negara-negara.",
      "Integrasi dan interkoneksi antara negara-negara, budaya, ekonomi, dan masyarakat di seluruh dunia.",
      "Pembentukan negara-negara baru sebagai akibat pertumbuhan ekonomi global."
    ], 2, "Globalisasi adalah proses integrasi dan keterhubungan lintas negara yang mencakup ekonomi, budaya, teknologi, dan masyarakat dunia."],

    ["M6-02", 6, "TF 1", "Dampak positif globalisasi di bidang ekonomi adalah ....", [
      "penurunan lapangan kerja global",
      "pengurangan pertumbuhan ekonomi",
      "peningkatan akses terhadap pasar global dan pertumbuhan ekonomi lebih cepat melalui perdagangan internasional",
      "pengurangan teknologi dan inovasi"
    ], 2, "Globalisasi membuka peluang ekspor, investasi, dan akses pasar internasional yang mempercepat pertumbuhan ekonomi."],

    ["M6-03", 6, "TF 1", "Dampak negatif globalisasi terhadap budaya lokal adalah ....", [
      "peningkatan keragaman budaya lokal",
      "pemeliharaan tradisi dan bahasa lokal",
      "homogenisasi budaya, di mana budaya lokal dapat tergeser oleh budaya global yang dominan",
      "peningkatan identitas budaya khas"
    ], 2, "Arus budaya global yang dominan berpotensi memicu homogenisasi budaya yang menggerus eksistensi budaya lokal."],

    ["M6-04", 6, "TF 1", "Apa peran utama teknologi informasi dalam globalisasi?", [
      "Memperkuat isolasi negara-negara.",
      "Membatasi pertukaran informasi dan budaya.",
      "Membatasi pertumbuhan ekonomi global.",
      "Memfasilitasi komunikasi dan pertukaran informasi secara cepat dan luas."
    ], 3, "Teknologi informasi mempercepat arus komunikasi, data, dan interaksi lintas negara tanpa terhalang jarak geografis."],

    ["M6-05", 6, "TF 1", "Bagaimana pandangan terhadap globalisasi dapat bervariasi?", [
      "Tidak ada variasi dalam pandangan terhadap globalisasi.",
      "Pandangan selalu positif di seluruh negara.",
      "Pandangan terhadap globalisasi sama di semua lapisan masyarakat.",
      "Pandangan bervariasi di berbagai negara, tergantung pada konteks budaya, ekonomi, dan politik."
    ], 3, "Setiap negara menyikapi globalisasi secara berbeda sesuai kesiapan ekonomi, nilai budaya, dan kepentingan politiknya."],

    ["M6-06", 6, "TF 1", "Apa yang dimaksud dengan \"homogenisasi budaya\" dalam konteks globalisasi?", [
      "Penghargaan terhadap keragaman budaya lokal.",
      "Peningkatan keberagaman budaya dalam masyarakat global.",
      "Penjagaan terhadap budaya tradisional.",
      "Hilangnya keunikan budaya lokal akibat pengaruh budaya global yang dominan."
    ], 3, "Homogenisasi budaya adalah penyeragaman budaya yang menyebabkan keunikan budaya lokal memudar akibat dominasi budaya global."],

    ["M6-07", 6, "TF 1", "Apa contoh nyata dampak globalisasi dalam kehidupan sehari-hari?", [
      "Penggunaan produk-produk hanya dari negara asal.",
      "Komunikasi dengan orang dari seluruh dunia melalui media sosial.",
      "Ketergantungan penuh pada sumber daya lokal.",
      "Pembatasan perdagangan internasional."
    ], 1, "Kemudahan berkomunikasi secara real-time dengan orang dari berbagai belahan dunia lewat media sosial adalah bukti nyata globalisasi."],

    ["M6-08", 6, "TF 1", "Bagaimana teknologi informasi berperan dalam globalisasi budaya?", [
      "Membatasi akses terhadap budaya lokal.",
      "Membatasi pertukaran ide dan gagasan antar budaya.",
      "Mendorong homogenisasi budaya.",
      "Memfasilitasi pertukaran informasi, ide, dan gagasan antar budaya di seluruh dunia."
    ], 3, "Teknologi informasi menjadi jembatan pertukaran ide, karya, dan gagasan lintas budaya secara global."],

    ["M6-09", 6, "TF 1", "Apa langkah yang dapat diambil oleh Bangsa Indonesia untuk mengatasi dampak negatif globalisasi secara bijak?", [
      "Meningkatkan ketergantungan pada ekonomi global.",
      "Memperkuat identitas budaya lokal.",
      "Menyebarkan budaya global secara luas.",
      "Mengurangi produksi pangan lokal."
    ], 1, "Memperkuat identitas budaya lokal menjadi filter agar bangsa tetap berkarakter di tengah derasnya arus budaya asing."],

    ["M6-10", 6, "TF 1", "Mengapa penguatan identitas budaya lokal penting dalam menghadapi globalisasi?", [
      "Untuk menghilangkan keunikan budaya lokal.",
      "Untuk mendorong homogenisasi budaya global.",
      "Untuk memperkuat identitas nasional dan mencegah hilangnya keunikan budaya Indonesia.",
      "Agar masyarakat lebih tergantung pada budaya asing."
    ], 2, "Pelestarian budaya lokal menjaga kekayaan multikultural yang menjadi fondasi identitas nasional Indonesia."],

    ["M6-11", 6, "TF 2", "Apa yang dimaksud dengan ketahanan nasional?", [
      "Kemampuan suatu negara untuk berperang.",
      "Keadaan ketika suatu negara bebas dari ancaman.",
      "Kemampuan suatu negara untuk melindungi dan mempertahankan kedaulatannya.",
      "Keadaan ketika suatu negara terisolasi dari dunia luar."
    ], 2, "Ketahanan nasional adalah kondisi dinamis dan kemampuan suatu bangsa untuk melindungi serta mempertahankan kedaulatan dari berbagai ancaman."],

    ["M6-12", 6, "TF 2", "Komponen apa saja yang termasuk dalam ketahanan nasional?", [
      "Hanya pertahanan militer.",
      "Ekonomi dan politik saja.",
      "Pertahanan keamanan, ekonomi, politik, sosial budaya, dan sumber daya alam.",
      "Hanya pertahanan keamanan dan politik."
    ], 2, "Ketahanan nasional bersifat komprehensif (Astagatra), mencakup pertahanan keamanan, ekonomi, politik, sosial budaya, hingga sumber daya alam."],

    ["M6-13", 6, "TF 2", "Apa peran TNI (Tentara Nasional Indonesia) dalam ketahanan nasional Indonesia?", [
      "Hanya bertanggung jawab untuk urusan militer.",
      "Tidak memiliki peran dalam ketahanan nasional.",
      "Menjaga pertahanan dan keamanan negara serta membantu dalam bencana alam dan pembangunan nasional.",
      "Hanya terlibat dalam hubungan internasional."
    ], 2, "TNI berperan menjaga pertahanan kedaulatan negara sekaligus membantu penanggulangan bencana alam dan pembangunan nasional (OMSP)."],

    ["M6-14", 6, "TF 2", "Mengapa penting bagi suatu negara untuk menjaga ketahanan nasional?", [
      "Hanya untuk memperkuat militer.",
      "Agar negara tersebut dapat menyerang negara lain.",
      "Hanya untuk memperluas pengaruh di tingkat global.",
      "Untuk melindungi kedaulatan, keutuhan wilayah, dan kesejahteraan rakyat dari berbagai ancaman."
    ], 3, "Ketahanan nasional menjamin keberlangsungan negara, keutuhan wilayah, serta kesejahteraan rakyat dari ancaman dalam maupun luar negeri."],

    ["M6-15", 6, "TF 2", "Apa yang dimaksud dengan ketahanan nasional dalam aspek ekonomi?", [
      "Hanya tentang pertumbuhan ekonomi.",
      "Melindungi kepentingan ekonomi negara dari serbuan asing.",
      "Memastikan stabilitas politik di dalam negeri.",
      "Menciptakan konflik ekonomi dengan negara-negara tetangga."
    ], 1, "Ketahanan ekonomi berfokus pada kemandirian dan perlindungan kepentingan ekonomi nasional dari tekanan maupun serbuan asing."],

    ["M6-16", 6, "TF 2", "Apa yang dimaksud dengan ketahanan nasional dalam aspek politik?", [
      "Hanya tentang pengaturan pemerintahan.",
      "Melindungi partai politik dari campur tangan luar.",
      "Menjaga stabilitas politik dan kelembagaan negara serta mendorong partisipasi aktif warga dalam proses demokrasi.",
      "Mengutamakan kepentingan politik internasional."
    ], 2, "Ketahanan politik tercermin dari stabilitas kelembagaan negara dan tingginya partisipasi demokratis warga negara."],

    ["M6-17", 6, "TF 2", "Bagaimana peran sumber daya alam dalam ketahanan nasional?", [
      "Tidak ada kaitan antara sumber daya alam dan ketahanan nasional.",
      "Sumber daya alam hanya berguna untuk ekonomi, bukan ketahanan nasional.",
      "Sumber daya alam dapat mendukung pertahanan keamanan dan ekonomi, serta melindungi lingkungan hidup.",
      "Sumber daya alam tidak penting dalam konteks ketahanan nasional."
    ], 2, "Pengelolaan sumber daya alam yang bijak menopang kemandirian ekonomi, pertahanan keamanan, sekaligus kelestarian lingkungan."],

    ["M6-18", 6, "TF 2", "Apa dampak positif globalisasi terhadap ketahanan nasional?", [
      "Peningkatan proteksionisme ekonomi.",
      "Pengurangan interaksi dengan negara lain.",
      "Peningkatan ketergantungan pada negara lain.",
      "Peluang untuk memperluas kerja sama ekonomi dan diplomasi internasional."
    ], 3, "Globalisasi memberi ruang bagi Indonesia untuk memperluas diplomasi dan kerja sama ekonomi internasional yang memperkuat posisi negara."],

    ["M6-19", 6, "TF 2", "Ancaman apa yang dapat mengganggu ketahanan nasional?", [
      "Peningkatan kerja sama internasional.",
      "Krisis kesehatan global.",
      "Kemandirian ekonomi.",
      "Kepemimpinan yang kuat."
    ], 1, "Krisis kesehatan global (seperti pandemi) merupakan ancaman non-militer serius yang dapat mengguncang stabilitas sosial dan ekonomi."],

    ["M6-20", 6, "TF 2", "Apa manfaat kerja sama internasional dalam menghadapi ancaman global terhadap ketahanan nasional?", [
      "Tidak ada manfaat dalam kerja sama internasional.",
      "Kerja sama internasional hanya berfokus pada bidang militer.",
      "Memungkinkan pertukaran informasi, sumber daya, dan upaya bersama untuk mengatasi ancaman berskala global.",
      "Hanya untuk meningkatkan kepentingan negara sendiri tanpa berbagi dengan negara lain."
    ], 2, "Ancaman lintas batas membutuhkan kolaborasi antarnegara melalui pertukaran informasi, sumber daya, dan penanganan bersama."]
  ];

  window.UT_SUBJECT_CONFIG = {
    id: "mkwn4109",
    code: "MKWN4109",
    shortCode: "PKn",
    title: "Pendidikan Kewarganegaraan",
    subtitle: "BMP UT • Modul 1–6 (120 Bank Soal)",
    description:
      "Bank soal lengkap 120 butir Tes Formatif BMP MKWN4109 Modul 1–6. Dilengkapi pengacakan lintas sesi, evaluasi modul, serta penjelasan materi singkat.",
    theme: "indigo",
    packages: [20, 40, 60, "all"],
    defaultCount: 40,
    modules: Object.keys(MODULE_INFO)
      .map(Number)
      .sort((a, b) => a - b)
      .map((id) => ({ id, title: MODULE_INFO[id].subtitle })),
    questions: RAW_QUESTIONS.map(([id, mod, tf, question, options, answer, explanation], idx) => ({
      id,
      modul: mod,
      modulTitle: MODULE_INFO[mod].subtitle,
      label: tf,
      noAsli: idx + 1,
      q: question,
      options,
      answer,
      explanation,
      note: ""
    }))
  };
})();
