(() => {
  "use strict";

  const RAW_PAI_QUESTIONS = [
    // ==================== MODUL 1: KEIMANAN & KETAKWAAN (10 SOAL) ====================
    {
      id: "M1K1-1", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Iman diartikan sebagai suatu kepercayaan atau sikap batin. Pengertian ini tidak sesuai dengan ....",
      options: ["hadis Nabi", "kamus bahasa Arab", "pendapat kebanyakan ulama", "keyakinan umat Islam"],
      answer: 0,
      explanation: "Menurut hadis Nabi riwayat Ibnu Majah (Aqdun bil qalbi wa iqrarun bil lisan wa amalun bil arkan), iman bukan sekadar kepercayaan/sikap batin, melainkan keterpaduan antara kalbu, ucapan, dan perilaku."
    },
    {
      id: "M1K1-2", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Ada dua kelompok manusia, yaitu mukmin dan kafir. Orang yang kafir kepada Allah dalam konteks bangsa Indonesia adalah ....",
      options: ["menerima ajaran Allah", "menolak ajaran Allah", "mempercayai adanya Allah", "merusak ciptaan Allah"],
      answer: 1,
      explanation: "Dalam BMP Modul 1, kelompok kafir didefinisikan sebagai orang yang menolak ajaran Allah, berbeda dengan mukmin yang menerima dan menerapkannya."
    },
    {
      id: "M1K1-3", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Bangsa Indonesia adalah bangsa yang beriman dan bertakwa kepada Allah. Pernyataan tersebut mengandung konsekuensi bahwa bangsa Indonesia harus ....",
      options: ["mengakui adanya Allah", "menerapkan konsep kepribadian nasional", "menerapkan konsep-konsep dari mana pun yang dipandang cocok", "menerapkan ajaran Allah"],
      answer: 3,
      explanation: "Konsekuensi logis dari keimanan dan ketakwaan (IMTAQ) bukan hanya pengakuan verbal, melainkan menerapkan ajaran Allah dalam kehidupan."
    },
    {
      id: "M1K1-4", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Aspek pertama dalam iman menurut hadis Nabi adalah kalbu. Pengertian kalbu yang sesuai dengan Al-Qur'an adalah ....",
      options: ["perasaan yang terdapat dalam dada", "keyakinan yang terletak pada jantung", "pikiran sebagai penampung tanggapan", "tanggapan yang terletak di dada"],
      answer: 1,
      explanation: "Sesuai kunci jawaban resmi BMP UT Modul 1 (hal. 1.49), kalbu dalam konteks ini merujuk pada keyakinan yang terletak pada jantung."
    },
    {
      id: "M1K1-5", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Salah satu sikap yang mencerminkan iman kepada Allah adalah ....",
      options: ["mengagumi ciptaan Allah", "memanfaatkan ciptaan Allah", "menerapkan ajaran Allah", "memikirkan kehebatan Allah"],
      answer: 2,
      explanation: "Iman menuntut realisasi nyata dalam perilaku (amalun bil arkan), yakni menerapkan ajaran Allah sebagaimana dicontohkan Rasulullah SAW."
    },
    {
      id: "M1K1-6", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Prasyarat menjadi mukmin billah adalah memahami isi Al-Qur'an. Di antara alasan yang mendukung pernyataan tersebut adalah ....",
      options: ["kehendak Allah akan diketahui oleh manusia jika memahami isi Al-Qur'an", "kehendak Allah diberikan kepada manusia yang dipilih-Nya dalam Al-Qur'an", "Al-Qur'an adalah kebanggaan umat manusia", "Al-Qur'an adalah senjata ampuh bagi umat Islam"],
      answer: 0,
      explanation: "Al-Qur'an berisi ketentuan nilai baik dan buruk berdasarkan parameter Allah, sehingga kehendak Allah hanya dapat diketahui dengan memahami isinya."
    },
    {
      id: "M1K1-7", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Berikut ini merupakan salah satu strategi dalam rangka pembinaan iman kepada Allah ....",
      options: ["meyakinkan kepada orang tentang kebenaran konsep yang diajukan Allah", "mencermati konsep-konsep yang diajukan Allah", "membandingkan keinginan Allah dengan keinginan manusia", "membandingkan kekurangan-kekurangan manusia"],
      answer: 0,
      explanation: "Pembinaan iman dilakukan secara akademik dan berkelanjutan untuk menumbuhkan keyakinan yang kokoh terhadap kebenaran konsep/ajaran Allah."
    },
    {
      id: "M1K1-8", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Salah satu ciri orang yang beriman kepada Allah adalah bertawakal kepada-Nya. Pengertian bertawakal kepada Allah dalam kaitannya dengan iman adalah ....",
      options: ["mengakui dan membenarkan keputusan Allah", "menerima dan menerapkan kepastian Allah", "menerima dan mengagumi pemberian dari Allah", "menerima dan menerapkan ajaran Allah"],
      answer: 0,
      explanation: "Tawakal merupakan sikap berserah diri dengan mengakui dan membenarkan keputusan Allah SWT setelah berikhtiar (QS. Al-Anfal: 2)."
    },
    {
      id: "M1K1-9", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Beriman atau tidaknya seseorang kepada Allah ditentukan berdasarkan ketentuan atau kehendak Allah, maksudnya adalah untuk ....",
      options: ["menilai beriman atau tidaknya seseorang dengan parameter kepatuhannya terhadap Allah", "menilai beriman atau tidaknya seseorang parameternya adalah keyakinannya sendiri", "manusia tidak layak menilai beriman atau tidaknya seseorang", "manusia harus menentukan parameter untuk menilai beriman atau tidaknya seseorang"],
      answer: 0,
      explanation: "Parameter keimanan bukan standar subjektif manusia, melainkan tingkat kepatuhan seseorang terhadap ketentuan Allah."
    },
    {
      id: "M1K1-10", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Keimanan & Ketakwaan • Tes Formatif",
      q: "Iman seseorang dapat bertambah dan berkurang. Untuk memperbarui iman seseorang, langkahnya ....",
      options: ["berdoa kepada Allah setiap saat", "mempelajari Al-Qur'an setiap saat", "mempelajari Al-Qur'an ketika kondisi panik", "mempelajari Al-Qur'an secara rutin dan terjadwal"],
      answer: 3,
      explanation: "Rangkuman BMP Modul 1 menegaskan bahwa belajar dan mengajar makna Al-Qur'an harus dilakukan secara rutin, terjadwal, dan berkelanjutan sepanjang hayat."
    },

    // ==================== MODUL 1: FILSAFAT KETUHANAN (10 SOAL) ====================
    {
      id: "M1K2-1", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Konsep Ketuhanan menurut pemikiran manusia berkembang secara bertahap. Tahapan tersebut adalah ....",
      options: ["animisme/dinamisme, henoteisme, politeisme, dan monoteisme", "animisme/dinamisme, monoteisme, henoteisme, dan politeisme", "animisme/dinamisme, politeisme, henoteisme, dan monoteisme", "monoteisme, henoteisme, animisme/dinamisme, dan politeisme"],
      answer: 2,
      explanation: "Evolusi pemikiran manusia tentang Tuhan berjalan bertahap: animisme/dinamisme → politeisme → henoteisme → monoteisme."
    },
    {
      id: "M1K2-2", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Kepercayaan kepada mukjizat seperti tongkat Nabi Musa menjadi ular, api menjadi es, dan lain-lain sejalan dengan ....",
      options: ["dinamisme", "panteisme", "monoteisme", "henoteisme"],
      answer: 0,
      explanation: "Sesuai kunci jawaban resmi BMP UT Modul 1, kepercayaan terhadap kekuatan luar biasa pada benda tertentu dalam konteks tes formatif ini disejajarkan dengan paham dinamisme."
    },
    {
      id: "M1K2-3", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Konsep Ketuhanan monoteisme yang dikembangkan dalam pemikiran modern (Barat) adalah paham ....",
      options: ["panteisme", "deisme", "eklektisme", "panteisme dan eklektisme"],
      answer: 1,
      explanation: "Pemikiran modern Barat mengembangkan paham deisme, yang memandang Tuhan sebagai pencipta yang transenden dan tidak campur tangan langsung setelah penciptaan."
    },
    {
      id: "M1K2-4", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Paham demokrasi tidak sejalan dengan monoteisme modern, kecuali ....",
      options: ["panteisme", "deisme", "eklektisme", "panteisme dan eklektisme"],
      answer: 1,
      explanation: "Deisme menekankan kebebasan kehendak manusia (free will) untuk mengatur alam dan urusannya sendiri, sehingga sejalan dengan prinsip demokrasi."
    },
    {
      id: "M1K2-5", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Konsep Ketuhanan dalam Islam yang sejalan dengan ajaran Islam adalah ....",
      options: ["mengakui adanya Allah", "memberikan kebebasan kepada Allah", "memfungsikan ajaran Allah", "memikirkan keadaan Allah"],
      answer: 2,
      explanation: "Konsep ketuhanan dalam Islam bersifat fungsional, yakni berfokus pada memfungsikan ajaran Allah dalam memanfaatkan ciptaan-Nya."
    },
    {
      id: "M1K2-6", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Bertuhan atau tidaknya manusia dipandang dari ajaran Islam adalah ....",
      options: ["mengakui keteraturan ciptaan Allah", "mengagumi kekuasaan Allah", "mengakui kebesaran Allah", "menerima ajaran Allah"],
      answer: 3,
      explanation: "Dalam ajaran Islam, bertuhan tidak cukup sebatas pengakuan intelektual, melainkan menerima dan menjalankan ajaran Allah."
    },
    {
      id: "M1K2-7", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Di dalam Al-Qur'an terdapat ayat-ayat yang mengungkapkan tentang gejala-gejala alamiah, seperti Ia menurunkan hujan dari langit, dari bumi yang gersang menumbuhkan aneka model tanaman. Di antara fungsi pengungkapan gejala-gejala alamiah adalah menyadarkan manusia agar ....",
      options: ["tidak egois", "egois", "ciptaan Allah", "patuh terhadap Allah"],
      answer: 3,
      explanation: "Pengungkapan ayat-ayat kauniah (gejala alam) bertujuan menyadarkan akal manusia atas kebesaran Sang Khalik agar tunduk dan patuh kepada Allah."
    },
    {
      id: "M1K2-8", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Di kalangan umat Islam terdapat dua mazhab (aliran) teologi yang berseberangan, yaitu ....",
      options: ["Jabariah dan Qadariah", "Ahlus Sunnah dan Syiah", "Syafiiyah dan Hanafiah", "Naksabandiah dan Tijaniah"],
      answer: 0,
      explanation: "Dua mazhab teologi klasik yang saling berseberangan mengenai kebebasan manusia dan takdir adalah Jabariah (predestination) dan Qadariah (free will)."
    },
    {
      id: "M1K2-9", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Salah satu usaha yang paling pokok dalam menumbuhkembangkan konsep Ketuhanan Yang Maha Esa di Indonesia adalah ....",
      options: ["meyakinkan adanya Tuhan", "meyakinkan Allah sebagai Tuhan", "mempelajari ketentuan Tuhan", "mempelajari perbuatan Tuhan"],
      answer: 2,
      explanation: "Karena konsep ketuhanan Islam bersifat fungsional, langkah pokok menumbuhkembangkannya adalah mempelajari ketentuan-ketentuan (ajaran) Tuhan."
    },
    {
      id: "M1K2-10", modul: 1, modulTitle: "Berketuhanan Yang Maha Esa", kb: "KB Filsafat Ketuhanan • Tes Formatif",
      q: "Di antara sikap yang tidak perlu dilakukan oleh umat Islam Indonesia adalah mengajak umat Islam ....",
      options: ["agar memusuhi pendukung aliran-aliran Islam yang dilarang Pemerintah", "mempelajari ajaran agama lain", "menerapkan Al-Qur'an", "mematuhi ajaran Allah"],
      answer: 0,
      explanation: "Umat Islam tidak perlu diajak untuk memusuhi sesama manusia/pendukung aliran tertentu, melainkan fokus pada pembinaan dan penerapan ajaran Islam secara damai."
    },

    // ==================== MODUL 2: HAKIKAT, MARTABAT, DAN TANGGUNG JAWAB MANUSIA (10 SOAL) ====================
    {
      id: "M2K1-1", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Yang dimaksud bahwa manusia sebagai makhluk fisik adalah ....",
      options: ["karena manusia memiliki otak dan jantung yang masing-masing anggota badan satu sama lain dihubungkan melalui susunan saraf yang sangat kompleks", "karena manusia memiliki otak dan jantung yang satu sama lain berhubungan", "karena manusia memiliki susunan saraf yang sangat kompleks", "karena masing-masing anggota badan satu sama lain dihubungkan melalui susunan saraf"],
      answer: 0,
      explanation: "Rangkuman BMP Modul 2 KB 1 menjelaskan wujud fisik manusia terdiri atas otak, jantung, dan seluruh anggota badan yang terhubung lewat susunan saraf yang sangat kompleks."
    },
    {
      id: "M2K1-2", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Yang dimaksud manusia sebagai makhluk nonfisik adalah ....",
      options: ["karena manusia memiliki ruh dan jiwa yang memerankan adanya proses berpikir, merasa, bersikap", "karena manusia mampu berserah diri serta mengabdi", "karena manusia memiliki kejiwaan manusia sebagai makhluk Allah", "karena manusia mampu memerankan berserah diri serta mengabdi"],
      answer: 0,
      explanation: "Kelengkapan nonfisik manusia adalah ruh dan jiwa yang menjalankan mekanisme kejiwaan berupa berpikir, merasa, bersikap, serta mengabdi kepada Allah."
    },
    {
      id: "M2K1-3", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Agama Islam mempunyai pandangan tertentu tentang manusia. Hakikat manusia menurut pandangan Islam adalah ....",
      options: ["manusia adalah makhluk hidup dan manusia sosial", "manusia adalah makhluk yang mempunyai potensi untuk mengembangkan dirinya", "manusia adalah makhluk hidup yang mempunyai akal, merasa, dan cenderung ke arah kebajikan", "manusia adalah makhluk yang berbudaya dan bisa dididik berakhlak mulia"],
      answer: 2,
      explanation: "Menurut pandangan Islam di BMP Modul 2, hakikat manusia adalah makhluk hidup yang berakal, berperasaan, dan memiliki kecenderungan fitrah ke arah kebajikan."
    },
    {
      id: "M2K1-4", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Dalam Al-Qur'an disebutkan wa laqad karramna bani adam (QS. Al-Isra': 70), ayat ini menunjukkan bahwa ....",
      options: ["manusia sebagai makhluk sosial", "manusia sebagai makhluk psikologis", "manusia sebagai makhluk unggulan", "manusia sebagai makhluk yang mampu berpikir"],
      answer: 2,
      explanation: "Potongan ayat 'wa laqad karramna bani adam' (Sungguh telah Kami muliakan anak-cucu Adam) menegaskan kedudukan manusia sebagai makhluk unggulan di antara ciptaan Allah."
    },
    {
      id: "M2K1-5", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Agama Islam memberikan gambaran tentang hakikat manusia sebagai makhluk yang sempurna, maksud pernyataan tersebut adalah ....",
      options: ["manusia dapat berjalan di atas dua kakinya dan mempunyai pancaindra", "manusia yang dalam segala tingkah lakunya selalu ingat kepada Allah", "manusia dengan akal mampu membudidayakan masyarakat", "manusia tingkat kehidupannya di samping ditentukan oleh akal juga oleh bisikan hati nuraninya"],
      answer: 3,
      explanation: "Kesempurnaan manusia ditentukan oleh keterpaduan daya akal serta bisikan hati nurani (tata nilai) dalam menentukan tujuan hidupnya."
    },
    {
      id: "M2K1-6", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Tujuan menjelaskan asal kejadian manusia dalam Al-Qur'an adalah menggambarkan ....",
      options: ["manusia dibuat dari tanah dan nanti akan kembali menjadi tanah", "manusia, unsur-unsur jasmaniahnya terbuat dari unsur zat yang ada dalam tanah", "manusia memerlukan dan menyenangi tanah sebagai lahan hidupnya", "agar manusia menyadari kebesaran dan ke-Maha Kuasaan Allah"],
      answer: 1,
      explanation: "Sesuai kunci Tes Formatif 1 Modul 2, penjelasan asal kejadian manusia dari tanah menggambarkan bahwa unsur jasmaniah manusia berasal dari unsur zat yang terdapat di dalam tanah."
    },
    {
      id: "M2K1-7", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Agama Islam itu menjadi pedoman hidup bagi manusia. Hakikat Islam sebagai pedoman hidup adalah ....",
      options: ["manusia tidak perlu mencari-cari kebenaran melalui akalnya semata yang relatif nilai kebenarannya", "manusia tidak pantas menjadikan ajaran selain Islam sebagai panutan dalam hidupnya sehari-hari", "ajaran Islam itu sebagai pedoman hidup masyarakat", "nilai ajaran Islam itu lebih tinggi dan universal dibandingkan dengan nilai budaya manusia"],
      answer: 3,
      explanation: "Islam menjadi pedoman hidup karena nilai-nilai ajarannya bersumber dari wahyu sehingga lebih tinggi dan bersifat universal dibanding nilai budaya manusia semata."
    },
    {
      id: "M2K1-8", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Allah menegaskan bahwa tujuan hidup manusia adalah mengabdikan dirinya kepada Allah. Pengertian mengabdikan diri kepada Allah adalah ....",
      options: ["hidup dan mati manusia itu untuk Allah", "manusia menuntut ilmu untuk diabdikannya kepada Allah", "manusia bekerja di bidang profesinya dalam rangka mengabdi kepada Allah", "manusia tidak menjadikan materi sebagai tujuan hidupnya"],
      answer: 0,
      explanation: "Pengabdian utuh kepada Allah berarti menjadikan seluruh hidup dan mati manusia semata-mata untuk Allah SWT (QS. Al-An'am: 162; Adz-Dzariyat: 56)."
    },
    {
      id: "M2K1-9", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Agama Islam sebagai pedoman hidup manusia memberi manfaat bagi manusia dan masyarakat. Manfaat Islam itu disebabkan agama Islam merupakan suprasistem dalam bidang ....",
      options: ["akidah dan keimanan", "syariah dan akhlak", "akidah dan syariah", "akidah, keimanan, syariah, dan akhlak"],
      answer: 3,
      explanation: "Islam mencakup sistem yang utuh dan menyeluruh (suprasistem) meliputi aspek akidah, keimanan, syariah, dan akhlak."
    },
    {
      id: "M2K1-10", modul: 2, modulTitle: "Hakikat, Martabat & Tanggung Jawab Manusia", kb: "KB 1 Hakikat Manusia • Tes Formatif 1",
      q: "Manfaat agama Islam bagi manusia meliputi ....",
      options: ["informasi tentang makhluk dan khalik serta hubungan antara keduanya", "petunjuk tentang yang baik dan buruk, benar dan salah, serta perintah dan larangan", "informasi tentang alam gaib dan nyata serta fungsinya masing-masing", "informasi tentang makhluk, khalik, alam gaib dan nyata, serta petunjuk tentang baik dan buruk"],
      answer: 3,
      explanation: "Pilihan D merangkum keseluruhan manfaat Islam: informasi tentang makhluk, Khalik, alam gaib dan nyata, serta petunjuk tentang baik dan buruk."
    },

    // ==================== MODUL 3: KONTRIBUSI ISLAM DALAM PERADABAN / MASYARAKAT BERADAB (10 SOAL) ====================
    {
      id: "M3K1-1", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Menurut Emile Durkheim yang dimaksud masyarakat adalah ....",
      options: ["suatu kenyataan yang objektif secara mandiri, bebas dari individu-individu yang merupakan anggota-anggotanya", "jalinan kesatuan yang terdiri dari hubungan-hubungan sosial", "penjumlahan dari individu-individu yang banyak", "kumpulan individu yang hidup bersama di dalam suatu wilayah"],
      answer: 0,
      explanation: "Emile Durkheim mendefinisikan masyarakat sebagai kenyataan objektif yang berdiri secara mandiri dan bebas dari individu anggotanya."
    },
    {
      id: "M3K1-2", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Yang termasuk unsur pokok masyarakat, kecuali ....",
      options: ["manusia yang hidup bersama", "bergaul selama jangka waktu yang lama", "adanya kesadaran bahwa setiap manusia yang menjadi anggotanya merupakan bagian dari suatu kesatuan", "adanya tokoh pemersatu"],
      answer: 3,
      explanation: "Unsur pokok masyarakat adalah manusia hidup bersama, bergaul lama, sadar sebagai satu kesatuan, dan membentuk sistem aturan/budaya—bukan adanya tokoh pemersatu."
    },
    {
      id: "M3K1-3", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Masyarakat beradab dan sejahtera dapat dikonseptualisasikan sebagai masyarakat ....",
      options: ["terbuka", "demokratis", "madani", "kota"],
      answer: 2,
      explanation: "Dalam BMP Modul 3, masyarakat beradab dan sejahtera dikonseptualisasikan sebagai masyarakat madani (civil society)."
    },
    {
      id: "M3K1-4", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Prinsip masyarakat madani adalah keadilan ....",
      options: ["bagi seluruh warga", "bagi warga yang seagama", "bagi sebagian kelompok", "dan kesejahteraan kelompok"],
      answer: 0,
      explanation: "Keadilan sosial dalam masyarakat madani berlaku universal bagi seluruh warga tanpa diskriminasi kelompok atau agama."
    },
    {
      id: "M3K1-5", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Masyarakat Madani yang dibangun oleh Nabi merupakan alternatif bagi masyarakat jahiliyyah. Sementara masyarakat madani yang hendak dibangun di dunia modern merupakan alternatif bagi bentuk pemerintahan ....",
      options: ["demokrasi", "legal", "otoriter", "parlementer"],
      answer: 2,
      explanation: "Di era modern, konsep civil society/masyarakat madani hadir sebagai alternatif atas pemerintahan yang bersifat otoriter."
    },
    {
      id: "M3K1-6", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Egalitarianisme memiliki arti, kecuali ....",
      options: ["semua orang sama dalam hukum", "perbedaan genealogis bukan menjadi ukuran dalam menegakkan hukum", "tidak ada diskriminasi etnis, agama, suku, dan lain-lain", "suatu paham yang memberi keistimewaan pada ras tertentu"],
      answer: 3,
      explanation: "Egalitarianisme justru menolak diskriminasi dan keistimewaan berdasarkan ras, etnis, atau keturunan tertentu."
    },
    {
      id: "M3K1-7", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Sikap menerima dengan tulus bahwa kemajemukan merupakan bagian dari hukum Allah dan karunia-Nya adalah ....",
      options: ["egalitarianisme", "toleransi", "pluralisme", "otoritarianisme"],
      answer: 2,
      explanation: "BMP Modul 3 mendefinisikan pluralisme sebagai sikap menghormati dan menerima kemajemukan secara tulus sebagai bagian dari hukum Allah dan karunia-Nya."
    },
    {
      id: "M3K1-8", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Hukum harus ditegakkan atas semua warga tanpa pandang bulu. Hal ini merupakan perwujudan dari prinsip ....",
      options: ["supremasi hukum", "keadilan", "liberalisme", "legalisme"],
      answer: 0,
      explanation: "Supremasi hukum berarti menempatkan hukum di atas segalanya dan menerapkannya tanpa memandang status 'atas' maupun 'bawah'."
    },
    {
      id: "M3K1-9", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Ayat yang berkenaan dengan pengawasan sosial terdapat di dalam ....",
      options: ["QS. Al-'Alaq: 1-5", "QS. Al-'Ashr: 1-3", "QS. An-Nashr: 1-4", "QS. Al-Baqarah: 168"],
      answer: 1,
      explanation: "QS. Al-'Ashr: 1–3 mengajarkan saling menasihati dalam kebenaran dan kesabaran sebagai wujud prinsip pengawasan sosial."
    },
    {
      id: "M3K1-10", modul: 3, modulTitle: "Kontribusi Islam dalam Peradaban", kb: "KB 1 Masyarakat Beradab & Sejahtera • Tes Formatif 1",
      q: "Ayat 'Wa lau syaa'a rabbuka la'aamana man fil ardhi kulluhum jami'an...' (QS. Yunus: 99) berkenaan dengan prinsip masyarakat madani, yaitu ....",
      options: ["egalitarianisme", "pluralisme", "otoritarianisme", "liberalisme"],
      answer: 1,
      explanation: "QS. Yunus: 99 menegaskan bahwa jika Allah menghendaki niscaya semua manusia beriman, sehingga keberagaman keyakinan merupakan sunnatullah (prinsip pluralisme)."
    },

    // ==================== MODUL 4: HUKUM / KESADARAN TAAT HUKUM ALLAH (10 SOAL) ====================
    {
      id: "M4K1-1", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Para ulama menjelaskan pengertian hukum syariat sebagai ....",
      options: ["peraturan atau adat yang secara resmi dianggap mengikat, yang dikukuhkan oleh penguasa atau pemerintah", "patokan (kaidah, ketentuan) mengenai peristiwa (alam) yang tertentu", "keputusan (pertimbangan) yang ditetapkan oleh hakim (di pengadilan) vonis", "seperangkat aturan yang berasal dari pembuat syariat (Allah SWT) yang berhubungan dengan perbuatan manusia"],
      answer: 3,
      explanation: "Hukum syariat menurut para ulama adalah seperangkat aturan dari pembuat syariat (Allah SWT) yang berkaitan dengan perbuatan manusia (perintah, larangan, atau pilihan)."
    },
    {
      id: "M4K1-2", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Dalam surat Al-'Ankabut/29: 45 dijelaskan tentang salah satu tuntutan hukum bagi manusia agar mengerjakan suatu ibadah berupa ....",
      options: ["puasa dan haji", "perkawinan dan perceraian", "membaca Al-Qur'an dan shalat", "sedekah dan zakat"],
      answer: 2,
      explanation: "QS. Al-'Ankabut: 45 memerintahkan untuk membaca apa yang diwahyukan dari Kitab (Al-Qur'an) dan mendirikan shalat."
    },
    {
      id: "M4K1-3", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Secara garis besar hukum syariat dibagi menjadi lima macam, yaitu ....",
      options: ["wajib 'ain, wajib kifayah, sunnah, makruh, dan mubah", "wajib, sunnah muakkad, sunnah ghairu muakkad, makruh, dan haram", "wajib, sunnah, makruh, haram, dan mubah", "fardhu 'ain, fardhu kifayah, sunnah, mubah, dan haram"],
      answer: 2,
      explanation: "Lima kategori hukum taklifi dalam Islam adalah wajib, sunnah (mandub), makruh, haram, dan mubah."
    },
    {
      id: "M4K1-4", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Pengertian sunnah ghairu muakkad adalah ....",
      options: ["perbuatan yang amat sering dilakukan oleh Rasulullah SAW, bahkan jarang sekali beliau tinggalkan", "perbuatan yang jarang dilakukan oleh Rasulullah SAW, bahkan jarang sekali beliau kerjakan, kecuali hanya beberapa kali saja", "perbuatan yang amat tidak pernah dilakukan oleh Rasulullah SAW", "perbuatan yang wajib oleh Rasulullah SAW, bahkan jarang sekali beliau tinggalkan"],
      answer: 1,
      explanation: "Sunnah muakkad amat sering dilakukan Nabi SAW, sedangkan sunnah ghairu muakkad jarang dilakukan oleh beliau (hanya beberapa kali saja)."
    },
    {
      id: "M4K1-5", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Di bawah ini adalah beberapa ungkapan yang dapat dikategorikan sebagai bernilai haram, kecuali ....",
      options: ["kalimat larangan tersebut dinyatakan dengan jelas dan tegas, misalnya dengan kata harrama", "secara tegas mengandung kata-kata yang menunjukkan keharusan untuk dikerjakan", "kalimat yang melarang itu menggunakan kata kerja yang melarang dan dibarengi dengan petunjuk (qarinah) yang menunjukkan benar-benar dilarang", "diperintahkan untuk menjauhinya"],
      answer: 1,
      explanation: "Ungkapan yang menunjukkan keharusan untuk dikerjakan adalah indikator hukum wajib, bukan haram."
    },
    {
      id: "M4K1-6", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Yang dimaksud dengan prinsip hukum Islam sebagaimana dijelaskan para ulama adalah ....",
      options: ["kebenaran universal yang inheren di dalam hukum Islam dan menjadi titik tolak pelaksanaan dan pembinaannya", "kaidah-kaidah pokok dalam hukum", "aturan-aturan yang ditetapkan oleh para ulama berdasarkan dalil", "hukum-hukum yang mengikat manusia berdasarkan aturan yang terdapat dalam Al-Qur'an"],
      answer: 0,
      explanation: "Prinsip hukum Islam adalah kebenaran universal yang melekat (inheren) dalam hukum Islam dan menjadi titik tolak pelaksanaan serta pembinaannya."
    },
    {
      id: "M4K1-7", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Suatu kaidah yang berbunyi 'Masalah-masalah dalam hukum Islam apabila telah menyempit maka menjadi meluas, apabila masalah-masalah tersebut telah meluas maka kembali menyempit', adalah cabang dari prinsip utama hukum Islam ....",
      options: ["prinsip tauhid", "prinsip amar ma'ruf nahi munkar", "prinsip keadilan", "prinsip toleransi"],
      answer: 3,
      explanation: "Kaidah kelonggaran saat kesulitan (menyempit menjadi meluas) merupakan cabang dari prinsip toleransi (tasamuh) dalam hukum Islam."
    },
    {
      id: "M4K1-8", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Surat Al-A'raf/7: 172 menjelaskan tentang prinsip utama dalam hukum Islam yaitu prinsip tauhid yang mengandung arti ....",
      options: ["seluruh manusia ada di bawah ketetapan yang sama sebagai hamba Allah", "hukum Islam yang mengatur persoalan manusia dari berbagai aspeknya harus dilandaskan kepada prinsip keadilan", "pada dasarnya semua manusia adalah sama meskipun faktanya berbeda dalam lahiriahnya", "hukum Islam tidak diterapkan berdasarkan paksaan"],
      answer: 0,
      explanation: "Prinsip tauhid berdasarkan QS. Al-A'raf: 172 menegaskan bahwa seluruh manusia berada di bawah ketetapan yang sama sebagai hamba Allah."
    },
    {
      id: "M4K1-9", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Salah satu cabang prinsip tauhid adalah 'beban hukum yang diciptakan oleh Allah bertujuan untuk kemaslahatan hidup manusia, bukan untuk kepentingan Allah SWT'. Hal tersebut didasarkan pada penjelasan ayat ....",
      options: ["Surat Al-Baqarah ayat 2-3", "Surat Al-Isra' ayat 7", "Surat Al-Hujurat ayat 13", "Surat Al-Maidah ayat 3"],
      answer: 1,
      explanation: "QS. Al-Isra': 7 ('Jika kamu berbuat baik berarti kamu berbuat baik untuk dirimu sendiri...') menjadi dasar cabang prinsip tauhid tentang kemaslahatan manusia."
    },
    {
      id: "M4K1-10", modul: 4, modulTitle: "Kesadaran Taat Hukum Allah SWT", kb: "KB 1 Kesadaran Taat Hukum • Tes Formatif 1",
      q: "Prinsip hukum Islam yang menyatakan bahwa sesama warga masyarakat harus saling menolong demi tercapainya kemaslahatan bersama, adalah penjelasan dari ....",
      options: ["prinsip tauhid", "prinsip keadilan", "prinsip tolong-menolong", "prinsip persamaan"],
      answer: 2,
      explanation: "Prinsip tolong-menolong (ta'awun) mendorong kerja sama antarwarga dalam kebajikan dan ketakwaan (QS. Al-Ma'idah: 2)."
    },

    // ==================== MODUL 5: AGAMA SEBAGAI SUMBER MORAL (10 SOAL) ====================
    {
      id: "M5K1-1", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Agama secara etimologis berasal dari bahasa Sanskerta, yaitu ....",
      options: ["a artinya tidak, gama artinya kacau", "a adalah cara, gama adalah jalan", "ag adalah jalan, ama adalah benar", "a adalah tidak, gama adalah benar"],
      answer: 0,
      explanation: "Secara etimologis dari bahasa Sanskerta, 'a' berarti tidak dan 'gama' berarti kacau, sehingga agama bermakna tidak kacau (teratur)."
    },
    {
      id: "M5K1-2", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Agama secara terminologi meliputi, kecuali ....",
      options: ["sistem kredo kepercayaan atas adanya sesuatu yang mutlak di luar manusia", "sistem ritus tata cara peribadatan manusia kepada yang mutlak", "sistem norma atau tata kaidah yang mengatur hubungan manusia dengan sesama manusia dan alam lainnya", "sistem aturan agar tidak kacau"],
      answer: 3,
      explanation: "'Tidak kacau' adalah definisi etimologis, bukan salah satu dari tiga unsur terminologis agama (kredo, ritus, dan norma)."
    },
    {
      id: "M5K1-3", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Secara garis besar agama diklasifikasikan ke dalam ....",
      options: ["tiga", "dua", "empat", "lima"],
      answer: 0,
      explanation: "Menurut Al-Maqdoosi di BMP Modul 5, agama diklasifikasikan ke dalam 3 kategori: wahyu/non-wahyu, misionaris/non-misionaris, dan lokal/universal."
    },
    {
      id: "M5K1-4", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Yang tidak termasuk klasifikasi agama adalah ....",
      options: ["agama nabi dan agama manusia", "agama wahyu dan non-wahyu", "agama misionaris dan non-misionaris", "agama rasial dan agama universal"],
      answer: 0,
      explanation: "Klasifikasi menurut Al-Maqdoosi tidak mengenal kategori 'agama nabi dan agama manusia'."
    },
    {
      id: "M5K1-5", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Yang tidak termasuk agama wahyu adalah ....",
      options: ["Islam", "Kristen", "Yahudi", "Hindu"],
      answer: 3,
      explanation: "Dalam klasifikasi Al-Maqdoosi pada BMP Modul 5, agama wahyu mencakup Islam, Kristen, dan Yahudi, sedangkan Hindu termasuk kategori non-wahyu."
    },
    {
      id: "M5K1-6", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Ilmu yang mempelajari baik dan buruk disebut etika. Karena itu etika bisa dikatakan sebagai ....",
      options: ["teori tentang moral", "sesuatu yang baik dan buruk", "masalah-masalah baik dan buruk", "kajian sistematis tentang baik dan buruk"],
      answer: 0,
      explanation: "Sesuai kunci Tes Formatif 1 Modul 5, etika sebagai ilmu tentang moral dapat disebut sebagai teori tentang moral."
    },
    {
      id: "M5K1-7", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "'Sumber kebaikan dan keburukan adalah kebahagiaan'. Pernyataan tersebut dikemukakan oleh ....",
      options: ["rasionalisme", "tradisionalisme", "egoistik hedonisme", "egoisme"],
      answer: 2,
      explanation: "Aliran egoistik hedonisme menjadikan kebahagiaan pribadi sebagai ukuran baik dan buruk."
    },
    {
      id: "M5K1-8", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Kebaikan dan keburukan diukur oleh kebahagiaan, tetapi kebahagiaan menurut kebanyakan orang yang merasakannya. Aliran ini disebut hedonisme universal. Salah seorang penggagasnya adalah ....",
      options: ["John Stuart Mill (1806 - 1873)", "Epicurus", "Plato", "Aristoteles"],
      answer: 0,
      explanation: "John Stuart Mill (1806–1873) adalah tokoh penggagas hedonisme universal (utilitarianisme), sedangkan Epicurus tokoh egoistik hedonisme."
    },
    {
      id: "M5K1-9", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Sumber utama moral dalam Islam adalah ....",
      options: ["tradisi", "sunnah", "Al-Qur'an", "akal"],
      answer: 2,
      explanation: "Berbeda dari etika umum yang berbasis akal, sumber utama etika/moral dalam Islam adalah wahyu, yakni Al-Qur'an."
    },
    {
      id: "M5K1-10", modul: 5, modulTitle: "Agama sebagai Sumber Moral & Akhlak", kb: "KB 1 Agama sebagai Sumber Moral • Tes Formatif 1",
      q: "Agama masih memiliki peranan yang besar bagi kehidupan manusia modern untuk menghindari krisis moral. Hal tersebut karena ajaran-ajaran agama bersifat ....",
      options: ["absolut", "relatif", "bisa berubah", "dapat disesuaikan dengan perubahan"],
      answer: 0,
      explanation: "Ajaran moral agama bersumber dari wahyu sehingga bersifat absolut, permanen, dan universal untuk membimbing manusia modern dari disorientasi."
    },

    // ==================== MODUL 6: IPTEKS DALAM PANDANGAN ISLAM (10 SOAL) ====================
    {
      id: "M6K1-1", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Meyakini dengan hati dan mengucapkan dengan lisan serta melakukan dengan perbuatan dengan anggota tubuh adalah merupakan pengertian dari ....",
      options: ["Islam", "Ihsan", "Iman", "Amal"],
      answer: 2,
      explanation: "Tiga unsur pokok (hati/kalbu, lisan, dan perbuatan anggota tubuh) merupakan definisi operasional dari iman."
    },
    {
      id: "M6K1-2", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Jika iman didefinisikan dengan pendirian yang diwujudkan dalam bentuk bahasa dan perilaku, maka istilah iman identik dengan ....",
      options: ["kepribadian manusia seutuhnya, pendirian yang konsisten, dan memiliki kecerdasan, kemauan dan keterampilan", "kepribadian manusia yang memiliki kecerdasan, kemauan dan keterampilan", "kepribadian manusia yang memiliki kecerdasan", "kepribadian manusia dan memiliki kecerdasan"],
      answer: 0,
      explanation: "Iman yang diwujudkan dalam bahasa dan perilaku mencerminkan kepribadian utuh, pendirian konsisten, serta keterpaduan kecerdasan, kemauan, dan keterampilan."
    },
    {
      id: "M6K1-3", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Para sarjana muslim berpandangan bahwa yang disebut ilmu itu tidak hanya terbatas pada pengetahuan (knowledge) dan ilmu (science) saja, melainkan ilmu oleh Allah dirumuskan dalam 'lauhil mahfudz' yang disampaikan kepada kita melalui Al-Qur'an dan As-Sunnah. Hal ini tercantum dalam Al-Qur'an ....",
      options: ["Surat Al-Buruj 21-22", "Surat Al-Baqarah 21-22", "Surat Al-Maidah 21-22", "Surat Al-Hajj 21-22"],
      answer: 0,
      explanation: "QS. Al-Buruj (85): 21–22 menyatakan bahwa Al-Qur'an yang mulia tersimpan dalam Lauhul Mahfudz."
    },
    {
      id: "M6K1-4", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Selain manusia didorong untuk mencari dan menggunakan ilmu, juga dia diwajibkan untuk menyebarluaskan ilmu, hal ini terdapat dalam Al-Qur'an surat ....",
      options: ["At-Taubah 122", "Al-Baqarah 122", "Al-Maidah 122", "Ali 'Imran 122"],
      answer: 0,
      explanation: "QS. At-Taubah (9): 122 menganjurkan sebagian umat memperdalam ilmu agama lalu kembali untuk memberi peringatan/menyebarluaskannya kepada kaumnya."
    },
    {
      id: "M6K1-5", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Menurut sebagian ulama, ayat yang berbicara tentang alam materi dan fenomenanya, dan yang memerintahkan manusia untuk mengetahui dan memanfaatkan alam ini sebanyak ....",
      options: ["750 ayat Al-Qur'an", "700 ayat Al-Qur'an", "650 ayat Al-Qur'an", "600 ayat Al-Qur'an"],
      answer: 0,
      explanation: "Menurut sebagian ulama yang dikutip di BMP Modul 6, terdapat sekitar 750 ayat Al-Qur'an yang membahas alam materi dan fenomenanya."
    },
    {
      id: "M6K1-6", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Kata sakhkhara dalam Al-Qur'an yang berkaitan dengan penjelasan fenomena alam, diartikan dengan padanan kata ....",
      options: ["menjelaskan", "menundukkan", "memberikan", "mengingatkan"],
      answer: 1,
      explanation: "Kata 'sakhkhara' berarti menundukkan, yakni Allah menundukkan alam semesta agar dapat dipelajari dan dimanfaatkan manusia."
    },
    {
      id: "M6K1-7", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Menurut pandangan Islam ilmu mencakup ....",
      options: ["ilmu Allah yang disampaikan kepada manusia melalui Al-Qur'an", "pengetahuan dan ilmu", "ilmu Allah yang disampaikan kepada manusia melalui Al-Qur'an dan As-Sunnah", "ilmu Allah yang disampaikan kepada manusia melalui Al-Qur'an, As-Sunnah, pengetahuan (knowledge), dan ilmu (science)"],
      answer: 3,
      explanation: "Konsep ilmu dalam Islam bersifat integratif: mencakup wahyu (Al-Qur'an dan As-Sunnah) sekaligus pengetahuan (knowledge) dan sains (science)."
    },
    {
      id: "M6K1-8", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Seni Islam dijelaskan oleh Muhammad Quthb dalam Manhaj At-Tarbiyah Al-Islamiyah adalah ....",
      options: ["ekspresi tentang keindahan wujud dari sisi pandangan Islam tentang alam, hidup, dan manusia yang mengantar menuju pertemuan sempurna antara kebenaran dan keindahan", "ekspresi tentang keindahan wujud dari sisi alam, hidup, dan manusia", "ekspresi yang mengantar menuju pertemuan sempurna antara kebenaran dan keindahan", "ekspresi menuju pertemuan sempurna antara kebenaran dan keindahan"],
      answer: 0,
      explanation: "Muhammad Quthb (Manhaj At-Tarbiyah Al-Islamiyah, hlm. 119) mendefinisikan seni Islam secara utuh sebagaimana pilihan A."
    },
    {
      id: "M6K1-9", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Padanan kata amal dalam bahasa Indonesia adalah ....",
      options: ["berpikir", "bekerja", "beribadah", "berzikir"],
      answer: 1,
      explanation: "Dalam BMP Modul 6, padanan kata 'amal' dalam bahasa Indonesia adalah bekerja (karya nyata)."
    },
    {
      id: "M6K1-10", modul: 6, modulTitle: "IPTEKS dalam Pandangan Islam", kb: "KB 1 Iman, IPTEKS & Amal • Tes Formatif 1",
      q: "Kata amal dalam Al-Qur'an terdapat ....",
      options: ["260 kata", "620 kata", "120 kata", "126 kata"],
      answer: 1,
      explanation: "Rangkuman BMP Modul 6 menyebutkan kata 'amal' terulang sebanyak 620 kali di dalam Al-Qur'an."
    },

    // ==================== MODUL 7: BUDAYA AKADEMIK & ETOS KERJA (10 SOAL) ====================
    {
      id: "M7K1-1", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Budaya akademik dalam Islam mengandung arti ....",
      options: ["kebiasaan menyangkut masalah keilmuan dalam Islam", "kebiasaan tentang tata cara beribadah dalam Islam", "tradisi yang berkaitan dengan masalah ketuhanan", "tradisi yang berhubungan dengan masalah keimanan"],
      answer: 0,
      explanation: "Budaya akademik dalam Islam adalah tradisi atau kebiasaan ilmiah yang berkembang menyangkut persoalan keilmuan."
    },
    {
      id: "M7K1-2", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Ayat Al-Qur'an yang pertama kali turun adalah ....",
      options: ["Surat Al-Qalam: 1-7", "Surat Al-Fatihah", "Surat Al-'Alaq: 1-5", "Surat Al-Kafirun"],
      answer: 2,
      explanation: "Wahyu pertama yang diturunkan adalah QS. Al-'Alaq: 1–5 yang berisi perintah membaca (Iqra')."
    },
    {
      id: "M7K1-3", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Terjemahan ayat yang berbunyi 'Bacalah dengan nama Tuhanmu' adalah ....",
      options: ["Al-'Alaq ayat 3", "Al-'Alaq ayat 1", "Al-'Alaq ayat 2", "Al-Qalam ayat 3"],
      answer: 1,
      explanation: "QS. Al-'Alaq ayat 1 berbunyi 'Iqra' bismi rabbikalladzi khalaq' (Bacalah dengan menyebut nama Tuhanmu yang menciptakan)."
    },
    {
      id: "M7K1-4", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Di antara apresiasi Al-Qur'an terhadap pentingnya ilmu pengetahuan adalah semua benar, kecuali ....",
      options: ["wahyu yang pertama berisi perintah membaca", "tugas sebagai khalifah di bumi akan sukses kalau berilmu", "Allah akan mengangkat derajat orang yang beriman dan berilmu", "diwajibkannya seorang muslim mengerjakan shalat"],
      answer: 3,
      explanation: "Kewajiban shalat adalah perintah ibadah ritual, bukan poin apresiasi khusus Al-Qur'an terhadap ilmu pengetahuan pada uraian KB 1 Modul 7."
    },
    {
      id: "M7K1-5", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Al-Qur'an mengecam orang-orang yang beragama hanya karena ikut-ikutan, tidak didasarkan kepada ilmu, hal ini dijelaskan dalam ....",
      options: ["Surat Al-Baqarah ayat 170 dan Al-Maidah ayat 104", "Surat Al-Baqarah ayat 107 dan Al-Maidah ayat 140", "Surat Al-Baqarah ayat 117 dan Al-Maidah ayat 114", "Surat Al-Baqarah ayat 77 dan Al-Maidah ayat 40"],
      answer: 0,
      explanation: "QS. Al-Baqarah: 170 dan QS. Al-Ma'idah: 104 mengecam sikap taqlid buta (hanya mengikuti nenek moyang tanpa dasar ilmu)."
    },
    {
      id: "M7K1-6", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Tiga tahapan yang diajarkan Al-Qur'an seperti dijelaskan dalam surat An-Nahl/16: 125 untuk mengajak manusia ke jalan Allah adalah ....",
      options: ["dengan diplomasi, dagang, dan perang", "dengan perkawinan, perdagangan, dan perdamaian", "dengan hikmah, nasihat yang baik, dan adu argumentasi yang lebih baik", "dengan membaca ayat Al-Qur'an, terjemahannya, dan tafsirnya"],
      answer: 2,
      explanation: "QS. An-Nahl: 125 mengajarkan tiga metode dakwah ilmiah: hikmah, mau'izhah hasanah (nasihat baik), dan mujadalah bil lati hiya ahsan (argumentasi lebih baik)."
    },
    {
      id: "M7K1-7", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Muslim yang memiliki budaya akademik berarti harus menggabungkan tiga unsur yaitu ....",
      options: ["kecerdasan akal, iman yang kokoh, dan hati yang tunduk kepada Allah SWT", "amal shalih, ibadah rajin, dan sekolah yang tinggi", "gelar yang banyak, sering berhaji, dan rajin shalat", "jabatan yang tinggi, harta yang banyak, dan status sosial yang mapan"],
      answer: 0,
      explanation: "Budaya akademik Islami memadukan kecerdasan akal, iman yang kokoh, dan ketundukan hati kepada Allah SWT."
    },
    {
      id: "M7K1-8", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Karakteristik seorang muslim yang berbudaya akademik dijelaskan dalam Al-Qur'an dalam ....",
      options: ["Surat Al-Baqarah ayat 30", "Surat Ali 'Imran ayat 191-193", "Surat Ali 'Imran ayat 91-93", "Surat Al-Baqarah ayat 170-173"],
      answer: 1,
      explanation: "QS. Ali 'Imran: 191–193 menggambarkan karakteristik ulil albab/muslim akademik yang selalu mengingat Allah dan memikirkan ciptaan-Nya."
    },
    {
      id: "M7K1-9", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Karakteristik orang yang memiliki budaya akademik menurut Al-Qur'an adalah ....",
      options: ["selalu beribadah dengan tekun", "selalu menuntut ilmu", "selalu berusaha mencari rezeki", "selalu mengingat Allah dan memikirkan ciptaan Allah"],
      answer: 3,
      explanation: "Inti karakter muslim berbudaya akademik adalah perpaduan dzikir (selalu mengingat Allah) dan fikir (memikirkan penciptaan langit dan bumi)."
    },
    {
      id: "M7K1-10", modul: 7, modulTitle: "Budaya Akademik & Etos Kerja", kb: "KB 1 Budaya Akademik • Tes Formatif 1",
      q: "Dalam surat Az-Zumar ayat 18 dijelaskan salah satu karakter orang yang berbudaya akademik, yaitu ....",
      options: ["konsisten menghadiri undangan", "istiqomah mengerjakan shalat jamaah", "konsisten mendengarkan ajaran yang lebih baik dan kemudian mengikutinya", "tidak memikirkan zat Allah"],
      answer: 2,
      explanation: "QS. Az-Zumar: 18 memuji orang yang mendengarkan perkataan/informasi lalu mengikuti apa yang paling baik di antaranya."
    },

    // ==================== MODUL 8: KONTRIBUSI AGAMA DALAM KEHIDUPAN POLITIK (10 SOAL) ====================
    {
      id: "M8K1-1", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Secara kebahasaan kata politik dalam kamus mengandung arti, semua pernyataan benar, kecuali ....",
      options: ["pengetahuan mengenai ketatanegaraan atau kenegaraan seperti sistem pemerintahan dan dasar pemerintahan", "segala urusan dan tindakan mengenai pemerintahan atau terhadap negara lain", "cara bertindak mengenai suatu masalah atau kebijakan", "segala cara untuk dapat meraih kekuasaan"],
      answer: 3,
      explanation: "Dalam KBBI dan BMP Modul 8, politik tidak berarti 'segala cara untuk meraih kekuasaan'."
    },
    {
      id: "M8K1-2", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Ayat utama yang berbicara tentang prinsip kekuasaan politik menurut para ulama adalah ....",
      options: ["An-Nisa ayat 1-3", "An-Nisa ayat 58-59", "An-Nisa ayat 85-89", "An-Nisa ayat 158-159"],
      answer: 1,
      explanation: "QS. An-Nisa': 58–59 merumuskan 4 prinsip kekuasaan politik: amanat, hukum adil, taat pada Allah-Rasul-ulil amri, dan kembali pada Al-Qur'an & Sunnah."
    },
    {
      id: "M8K1-3", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Ada beberapa prinsip kekuasaan politik yang diajarkan oleh Al-Qur'an, di antaranya dijelaskan di bawah ini, kecuali ....",
      options: ["kewajiban untuk menunaikan amanah", "perintah untuk menetapkan hukum dengan adil", "perintah taat kepada Allah, Rasul, dan Ulil Amri", "kewajiban untuk mengerjakan shalat"],
      answer: 3,
      explanation: "Kewajiban shalat adalah rukun ibadah mahdlah, bukan bagian dari 4 prinsip kekuasaan politik dalam QS. An-Nisa': 58–59."
    },
    {
      id: "M8K1-4", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Di bawah ini beberapa contoh prinsip politik yang amanah, kecuali ....",
      options: ["menggunakan fasilitas yang disediakan negara untuk kepentingan pribadi", "melaksanakan tugas sesuai dengan norma yang berlaku", "selalu memikirkan kepentingan masyarakatnya", "mementingkan kepentingan rakyat di atas kepentingan pribadi dan golongan"],
      answer: 0,
      explanation: "Menggunakan fasilitas negara untuk kepentingan pribadi merupakan bentuk pengkhianatan terhadap amanah publik."
    },
    {
      id: "M8K1-5", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Di bawah ini adalah beberapa jenis amanat yang diajarkan oleh agama Islam, kecuali ....",
      options: ["amanat antara manusia dengan Allah SWT", "amanat antara manusia dengan manusia lainnya", "amanat antara manusia dengan dirinya sendiri", "amanat antara manusia dengan idolanya"],
      answer: 3,
      explanation: "Tiga jenis amanat dalam Islam adalah amanat kepada Allah, sesama manusia, dan diri sendiri—bukan kepada idolanya."
    },
    {
      id: "M8K1-6", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Dalam surat Al-Baqarah/2: 151 disinggung salah satu amanat yang dipikul oleh pemegang kekuasaan politik adalah ....",
      options: ["memakmurkan masyarakat", "membangun sarana dan prasarana", "mencerdaskan dan membangun kekuatan bidang spiritual", "menyediakan sandang dan pangan"],
      answer: 2,
      explanation: "QS. Al-Baqarah: 151 merujuk pada amanat menyucikan jiwa dan mengajarkan hikmah/ilmu, yakni mencerdaskan dan membangun kekuatan spiritual masyarakat."
    },
    {
      id: "M8K1-7", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Salah satu prinsip ajaran politik yang diajarkan oleh Al-Qur'an adalah menegakkan hukum secara adil, di bawah ini contoh penegakan hukum yang adil, kecuali ....",
      options: ["menegakkan hukum tidak tebang pilih", "memberi perlakuan yang sama di muka hukum terhadap siapa pun yang melanggar", "kalau atasan kita yang melanggar maka harus diperingan hukumannya", "sekalipun teman atau keluarga maka hukum tetap harus sebagai panglima"],
      answer: 2,
      explanation: "Meringankan hukuman atasan melanggar prinsip keadilan dan kesetaraan di muka hukum."
    },
    {
      id: "M8K1-8", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Ketaatan terhadap ulil amri adalah salah satu prinsip politik yang diajarkan oleh Al-Qur'an, dan ini sangat penting bagi kemajuan bangsa. Di bawah ini contoh sikap taat terhadap ulil amri, kecuali ....",
      options: ["mengikuti setiap aturan yang ada sepanjang tidak bertentangan dengan agama", "bersikap masa bodoh terhadap lingkungan sekitarnya", "mematuhi rambu-rambu lalu lintas di jalan raya", "mengikuti aturan yang berlaku di setiap instansi"],
      answer: 1,
      explanation: "Bersikap masa bodoh terhadap lingkungan sekitar bukan bentuk ketaatan maupun partisipasi warga negara yang baik."
    },
    {
      id: "M8K1-9", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Di bawah ini contoh-contoh tentang hal-hal yang harus dilakukan oleh ulil amri, kecuali ....",
      options: ["memberdayakan kaum dhuafa supaya lebih sejahtera", "membangun sekolah-sekolah dalam rangka mencerdaskan rakyat", "menyediakan fasilitas kesehatan yang terjangkau bagi masyarakat", "mengatur ritual dan tata cara ibadah setiap muslim"],
      answer: 3,
      explanation: "Tugas ulil amri menyangkut kemaslahatan publik (pendidikan, kesehatan, dhuafa), bukan mengatur tata cara ritual ibadah pribadi yang sudah baku dari syariat."
    },
    {
      id: "M8K1-10", modul: 8, modulTitle: "Kontribusi Agama dalam Politik", kb: "KB 1 Kontribusi Agama dalam Politik • Tes Formatif 1",
      q: "Di bawah ini adalah sifat yang harus dimiliki oleh seseorang yang mendapat amanat sebagai pemegang kekuasaan politik, kecuali ....",
      options: ["selalu bertindak dan berkata jujur", "dapat menjadi teladan yang baik", "amanah dengan jabatan yang diemban", "harus pandai mengambil hati terhadap atasan"],
      answer: 3,
      explanation: "Lima kriteria pemimpin ideal di BMP Modul 8: jujur, amanah, terampil komunikasi, cerdas, dan teladan—bukan pandai mengambil hati atasan."
    },

    // ==================== MODUL 9: KERUKUNAN DALAM KEBERAGAMAN (10 SOAL) ====================
    {
      id: "M9K1-1", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Setiap manusia dianugerahi fitrah beragama, artinya ....",
      options: ["manusia sejak lahir membawa akal", "manusia itu makhluk yang suci", "manusia sejak lahir tidak membawa dosa", "manusia dianugerahi Allah potensi untuk mengenal Tuhan"],
      answer: 3,
      explanation: "Fitrah beragama berarti potensi bawaan yang dianugerahkan Allah kepada setiap manusia sejak lahir untuk mengenal Tuhan."
    },
    {
      id: "M9K1-2", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Anugerah fitrah beragama tersebut sebagai perwujudan ....",
      options: ["hukum alam bagi makhluk-Nya", "kekuasaan Allah terhadap makhluk-Nya", "kasih sayang Allah kepada hamba-Nya", "takdir Allah terhadap manusia"],
      answer: 2,
      explanation: "Pemberian fitrah bertuhan merupakan wujud kasih sayang (rahmat) Allah SWT kepada seluruh hamba-Nya."
    },
    {
      id: "M9K1-3", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Supaya manusia tidak keliru dalam mengaktualkan fitrahnya maka Allah ....",
      options: ["menciptakan langit dan bumi", "mengutus para rasul dengan membawa wahyu Allah yang berisi tuntunan agama", "menciptakan jin dan manusia supaya beribadah", "menciptakan alam semesta sebagai perwujudan kekuasaan-Nya"],
      answer: 1,
      explanation: "Karena fitrah masih berupa potensi, Allah mengutus para rasul membawa wahyu berisi tuntunan agama agar manusia tidak keliru mengaktualkannya."
    },
    {
      id: "M9K1-4", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Dalam surat Al-A'raf ayat 172 Allah menjelaskan bahwa setiap manusia telah melakukan perjanjian dengan Allah, ketika Allah bertanya kepada manusia, 'Bukankah Aku ini Tuhan kalian?' Manusia menjawab ....",
      options: ["betul Tuhan kami bersaksi", "betul Tuhan kami setuju", "betul Tuhan kami mengaku salah", "betul Tuhan kami adalah hamba-Mu"],
      answer: 0,
      explanation: "Dalam QS. Al-A'raf: 172, jawaban kesaksian manusia atas perjanjian primordial tersebut adalah 'Balaa syahidnaa' (Betul Tuhan, kami bersaksi)."
    },
    {
      id: "M9K1-5", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Alasan mengapa Allah menjelaskan bahwa setiap manusia diberi fitrah beragama adalah ....",
      options: ["supaya manusia memahami", "supaya manusia di akhirat tidak mengatakan kami tidak mengenal Tuhan", "supaya manusia ingkar", "supaya manusia beribadah"],
      answer: 1,
      explanation: "Lanjutan QS. Al-A'raf: 172 menegaskan agar pada hari kiamat manusia tidak beralasan lengah atau tidak mengenal Tuhan."
    },
    {
      id: "M9K1-6", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Nabi bersabda 'setiap anak terlahir dalam keadaan fitrah', artinya pernyataan di bawah ini semua benar, kecuali ....",
      options: ["setiap anak terlahir dalam keadaan suci", "setiap anak terlahir dalam keadaan tidak membawa dosa", "setiap anak terlahir mempunyai akal", "setiap anak terlahir beragama Islam"],
      answer: 3,
      explanation: "Sesuai kunci Tes Formatif 1 Modul 9 UT, fitrah bermakna suci, tanpa dosa, dan berakal/berpotensi bertuhan—bukan otomatis langsung beragama secara formal (pilihan D dikecualikan)."
    },
    {
      id: "M9K1-7", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Di bawah ini adalah istilah yang digunakan Al-Qur'an yang mengandung arti agama, kecuali ....",
      options: ["al-Din", "al-Sibghah", "Qaum", "al-Hanif"],
      answer: 2,
      explanation: "Istilah Al-Qur'an yang mengandung arti agama adalah al-Din, al-Sibghah, dan al-Hanif; sedangkan Qaum berarti kaum/bangsa."
    },
    {
      id: "M9K1-8", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Sebagai makhluk yang diberi akal maka manusia diberi kebebasan untuk memilih, kecuali ....",
      options: ["menjadi orang beriman atau tidak beriman", "menjadi orang yang taat kepada Allah atau ingkar", "menjadi orang Arab atau non-Arab", "menjadi orang yang bersyukur atau kufur"],
      answer: 2,
      explanation: "Kebangsaan/etnis (Arab atau non-Arab) adalah ketetapan bawaan sejak lahir, bukan pilihan kehendak bebas manusia."
    },
    {
      id: "M9K1-9", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Kebebasan yang diberikan oleh Allah kepada manusia bukan tanpa batas, tetapi kebebasan tersebut membawa konsekuensi ....",
      options: ["manusia harus berusaha mencari rezeki", "manusia harus mengetahui tujuan hidupnya", "manusia harus mempertanggungjawabkan pilihannya tersebut di sisi Allah SWT", "manusia harus melaksanakan kewajibannya"],
      answer: 2,
      explanation: "Setiap pilihan bebas manusia akan dimintai pertanggungjawaban (balasan) di sisi Allah SWT pada hari akhirat."
    },
    {
      id: "M9K1-10", modul: 9, modulTitle: "Kerukunan dalam Keberagaman", kb: "KB 1 Agama sebagai Rahmat • Tes Formatif 1",
      q: "Kebebasan yang dimiliki oleh manusia termasuk beragama melahirkan hak sekaligus kewajiban. Pernyataan di bawah ini semua benar, kecuali ....",
      options: ["manusia berhak memilih agama apa saja yang diyakininya, tetapi yang paling benar di sisi Allah hanyalah Islam", "pelaksanaan terhadap kewajiban beragama tidak boleh melanggar hak orang lain", "demi menyempurnakan kewajiban beragama boleh memaksa orang lain untuk memeluk agama yang sama dengannya", "setiap muslim semestinya menjadi orang yang bertanggung jawab terhadap tugas dan kewajibannya"],
      answer: 2,
      explanation: "Islam secara tegas melarang pemaksaan agama kepada orang lain (tidak ada paksaan dalam memeluk agama)."
    }
  ];

  window.UT_SUBJECT_CONFIG = {
    id: "mkwn4101",
    code: "MKWN4101",
    shortCode: "PAI",
    title: "Pendidikan Agama Islam",
    subtitle: "BMP UT • Ali Nurdin dkk. (Modul 1–9)",
    description:
      "Seluruh 100 pertanyaan dan kunci jawaban bersumber langsung dari Tes Formatif BMP MKWN4101 / MKDU4221 (Universitas Terbuka). Setiap jawaban langsung dikoreksi lengkap dengan pembahasan.",
    theme: "emerald",
    packages: [20, 40, 60, "all"],
    defaultCount: 40,
    modules: [
      { id: 1, title: "Berketuhanan Yang Maha Esa" },
      { id: 2, title: "Hakikat, Martabat & Tanggung Jawab Manusia" },
      { id: 3, title: "Kontribusi Islam dalam Peradaban" },
      { id: 4, title: "Kesadaran Taat Hukum Allah SWT" },
      { id: 5, title: "Agama sebagai Sumber Moral & Akhlak" },
      { id: 6, title: "IPTEKS dalam Pandangan Islam" },
      { id: 7, title: "Budaya Akademik & Etos Kerja" },
      { id: 8, title: "Kontribusi Agama dalam Politik" },
      { id: 9, title: "Kerukunan dalam Keberagaman" }
    ],
    questions: RAW_PAI_QUESTIONS.map((item, idx) => ({
      id: item.id,
      modul: item.modul,
      modulTitle: item.modulTitle,
      label: item.kb,
      noAsli: idx + 1,
      q: item.q,
      options: item.options,
      answer: item.answer,
      explanation: item.explanation,
      note: ""
    }))
  };
})();
