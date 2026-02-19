import { NewsArticle } from '../types';

const categories = ['Nasional', 'Ekonomi', 'Teknologi', 'Budaya', 'Olahraga'];
const authors = ['Budi Santoso', 'Siti Aminah', 'Andi Wijaya', 'Dewi Lestari', 'Rizky Pratama', 'Hendra Kusuma', 'Maya Putri', 'Lina Marlina', 'Fajar Ramadhan', 'Eko Prasetyo'];

const generateArticles = (count: number): NewsArticle[] => {
  const articles: NewsArticle[] = [];
  
  // Base 20 articles from previous turn
  const baseArticles: NewsArticle[] = [
    {
      id: '1',
      title: 'Pembangunan IKN Masuk Fase Krusial, Infrastruktur Dasar Rampung 90%',
      excerpt: 'Pemerintah optimis pusat pemerintahan di Ibu Kota Nusantara siap digunakan untuk upacara kemerdekaan mendatang.',
      content: 'Pembangunan Ibu Kota Nusantara (IKN) di Kalimantan Timur terus menunjukkan progres signifikan. Hingga Februari 2026, infrastruktur dasar seperti jalan tol akses, sistem penyediaan air minum, dan gedung-gedung pemerintahan utama telah mencapai 90% penyelesaian. Menteri PUPR menyatakan bahwa fokus saat ini adalah pada penyelesaian interior dan lanskap kawasan inti pusat pemerintahan.',
      category: 'Nasional',
      author: 'Budi Santoso',
      date: '2026-02-18',
      imageUrl: 'https://picsum.photos/seed/ikn/800/450',
      readTime: '5 min'
    },
    {
      id: '2',
      title: 'Transformasi Digital UMKM Indonesia: Target 30 Juta Onboarding Tercapai',
      excerpt: 'Kementerian Koperasi dan UKM mengumumkan keberhasilan program digitalisasi UMKM di seluruh pelosok negeri.',
      content: 'Indonesia berhasil mencatat sejarah baru dalam ekonomi digital. Target 30 juta UMKM masuk ke ekosistem digital akhirnya tercapai lebih cepat dari jadwal. Transformasi ini didorong oleh adopsi QRIS yang masif dan pelatihan intensif di tingkat desa. Hal ini diharapkan dapat meningkatkan kontribusi UMKM terhadap PDB nasional secara signifikan.',
      category: 'Ekonomi',
      author: 'Siti Aminah',
      date: '2026-02-17',
      imageUrl: 'https://picsum.photos/seed/umkm/800/450',
      readTime: '4 min'
    },
    {
      id: '3',
      title: 'Startup Jakarta Luncurkan AI Bahasa Daerah Pertama di Dunia',
      excerpt: 'Teknologi kecerdasan buatan kini mampu memahami dan menerjemahkan lebih dari 50 bahasa daerah Indonesia dengan akurasi tinggi.',
      content: 'Sebuah startup teknologi asal Jakarta, NusantaraAI, baru saja meluncurkan model bahasa besar (LLM) yang dikhususkan untuk bahasa-bahasa daerah di Indonesia. Mulai dari Bahasa Jawa, Sunda, hingga bahasa-bahasa di Papua kini dapat diproses dengan akurasi mencapai 95%. Inovasi ini bertujuan untuk melestarikan kekayaan linguistik Indonesia di era digital.',
      category: 'Teknologi',
      author: 'Andi Wijaya',
      date: '2026-02-16',
      imageUrl: 'https://picsum.photos/seed/tech/800/450',
      readTime: '6 min'
    },
    {
      id: '4',
      title: 'Festival Budaya Borobudur Tarik Ribuan Wisatawan Mancanegara',
      excerpt: 'Kemeriahan seni pertunjukan di pelataran Candi Borobudur menjadi magnet utama pariwisata Jawa Tengah tahun ini.',
      content: 'Festival Budaya Borobudur yang berlangsung selama sepekan terakhir sukses menarik perhatian dunia. Ribuan wisatawan dari berbagai negara memadati kawasan Magelang untuk menyaksikan kolaborasi tari tradisional dan pemetaan cahaya (light mapping) modern di dinding candi. Acara ini membuktikan bahwa warisan budaya tetap relevan dan menarik bagi generasi global.',
      category: 'Budaya',
      author: 'Dewi Lestari',
      date: '2026-02-15',
      imageUrl: 'https://picsum.photos/seed/borobudur/800/450',
      readTime: '3 min'
    },
    {
      id: '5',
      title: 'Timnas Indonesia Lolos ke Putaran Final Piala Dunia 2026',
      excerpt: 'Sejarah tercipta! Skuad Garuda berhasil mengamankan tiket ke panggung sepak bola terbesar dunia setelah kemenangan dramatis.',
      content: 'Euforia melanda seluruh penjuru tanah air setelah Tim Nasional Indonesia dipastikan lolos ke putaran final Piala Dunia 2026. Kemenangan tipis atas lawan tangguh di babak kualifikasi terakhir memastikan posisi Indonesia di grup elit dunia. Pelatih menyatakan bahwa ini adalah hasil kerja keras kolektif selama bertahun-tahun dalam pembinaan usia muda.',
      category: 'Olahraga',
      author: 'Rizky Pratama',
      date: '2026-02-14',
      imageUrl: 'https://picsum.photos/seed/football/800/450',
      readTime: '7 min'
    },
    {
      id: '6',
      title: 'Rupiah Menguat Terhadap Dolar AS di Tengah Stabilitas Politik',
      excerpt: 'Nilai tukar rupiah menunjukkan performa positif seiring dengan meningkatnya kepercayaan investor asing.',
      content: 'Pasar keuangan Indonesia menyambut baik stabilitas politik pasca transisi pemerintahan. Rupiah tercatat menguat ke level terbaiknya dalam dua tahun terakhir terhadap Dolar AS. Analis ekonomi memprediksi tren positif ini akan berlanjut didukung oleh neraca perdagangan yang tetap surplus selama 20 bulan berturut-turut.',
      category: 'Ekonomi',
      author: 'Hendra Kusuma',
      date: '2026-02-13',
      imageUrl: 'https://picsum.photos/seed/money/800/450',
      readTime: '4 min'
    },
    {
      id: '7',
      title: 'Inovasi Baterai Listrik Berbasis Nikel Lokal Mulai Produksi Massal',
      excerpt: 'Indonesia resmi memulai produksi massal sel baterai kendaraan listrik menggunakan bahan baku nikel dari Sulawesi.',
      content: 'Langkah besar menuju pusat ekosistem EV dunia diambil Indonesia dengan dimulainya produksi massal baterai listrik di pabrik terintegrasi pertama di Asia Tenggara. Menggunakan teknologi terbaru, baterai ini diklaim memiliki efisiensi lebih tinggi dan biaya produksi lebih rendah karena kedekatan dengan sumber bahan baku nikel di Morowali.',
      category: 'Teknologi',
      author: 'Agus Setiawan',
      date: '2026-02-12',
      imageUrl: 'https://picsum.photos/seed/battery/800/450',
      readTime: '5 min'
    },
    {
      id: '8',
      title: 'Revitalisasi Kota Tua Jakarta Selesai, Kini Jadi Kawasan Rendah Emisi',
      excerpt: 'Wajah baru Kota Tua Jakarta menawarkan ruang publik yang lebih luas bagi pejalan kaki dan pesepeda.',
      content: 'Kawasan bersejarah Kota Tua Jakarta kini tampil lebih segar setelah proyek revitalisasi besar-besaran rampung. Dengan konsep Low Emission Zone (LEZ), kendaraan pribadi kini dilarang melintas di area inti, memberikan kenyamanan bagi warga untuk menikmati arsitektur kolonial sambil berjalan kaki. Fasilitas transportasi umum juga terintegrasi langsung dengan stasiun terdekat.',
      category: 'Nasional',
      author: 'Maya Putri',
      date: '2026-02-11',
      imageUrl: 'https://picsum.photos/seed/kotatua/800/450',
      readTime: '4 min'
    },
    {
      id: '9',
      title: 'Kuliner Nusantara Mendunia: Rendang Jadi Menu Favorit di New York',
      excerpt: 'Restoran Indonesia di Amerika Serikat melaporkan lonjakan permintaan untuk hidangan otentik Sumatra Barat.',
      content: 'Popularitas kuliner Indonesia terus menanjak di kancah internasional. Di New York, beberapa restoran fine dining mulai memasukkan Rendang sebagai menu andalan mereka. Para kritikus makanan memuji kompleksitas bumbu dan teknik memasak lambat yang menghasilkan cita rasa unik. Pemerintah terus mendorong diplomasi kuliner melalui program "Indonesia Spice Up the World".',
      category: 'Budaya',
      author: 'Lina Marlina',
      date: '2026-02-10',
      imageUrl: 'https://picsum.photos/seed/rendang/800/450',
      readTime: '3 min'
    },
    {
      id: '10',
      title: 'Jonatan Christie Pertahankan Gelar Juara di Indonesia Open 2026',
      excerpt: 'Tunggal putra andalan Indonesia sukses naik podium tertinggi setelah mengalahkan rival bebuyutannya di final.',
      content: 'Istora Senayan bergemuruh saat Jonatan Christie berhasil mengunci kemenangan di partai final Indonesia Open 2026. Pertandingan yang berlangsung selama 75 menit tersebut menunjukkan ketangguhan mental dan fisik Jojo. Kemenangan ini memperkokoh posisinya di peringkat satu dunia BWF.',
      category: 'Olahraga',
      author: 'Fajar Ramadhan',
      date: '2026-02-09',
      imageUrl: 'https://picsum.photos/seed/badminton/800/450',
      readTime: '5 min'
    },
    {
      id: '11',
      title: 'Pemerintah Luncurkan Beasiswa Khusus Talenta Digital Masa Depan',
      excerpt: 'Program beasiswa baru ini menargetkan 100.000 mahasiswa untuk mendalami bidang AI, Blockchain, dan Cybersecurity.',
      content: 'Menghadapi tantangan ekonomi masa depan, pemerintah meluncurkan program beasiswa "Nusantara Digital Scholars". Program ini memberikan pendanaan penuh bagi mahasiswa berprestasi untuk belajar di universitas top dunia maupun dalam negeri dalam bidang teknologi mutakhir. Tujuannya adalah menciptakan SDM unggul yang siap memimpin revolusi industri 4.0.',
      category: 'Nasional',
      author: 'Eko Prasetyo',
      date: '2026-02-08',
      imageUrl: 'https://picsum.photos/seed/student/800/450',
      readTime: '4 min'
    },
    {
      id: '12',
      title: 'Ekspor Kopi Indonesia Tembus Rekor Baru di Pasar Eropa',
      excerpt: 'Kopi spesialti dari Gayo, Toraja, dan Kintamani semakin diminati oleh pecinta kopi di Jerman dan Perancis.',
      content: 'Volume ekspor kopi Indonesia ke Uni Eropa mencatatkan pertumbuhan sebesar 25% pada kuartal pertama tahun ini. Permintaan yang tinggi terutama datang untuk varietas Arabika spesialti yang memiliki profil rasa unik. Para petani kopi kini mulai menerapkan standar keberlanjutan internasional untuk memenuhi kriteria pasar Eropa yang ketat.',
      category: 'Ekonomi',
      author: 'Rina Sulistyo',
      date: '2026-02-07',
      imageUrl: 'https://picsum.photos/seed/coffee/800/450',
      readTime: '5 min'
    },
    {
      id: '13',
      title: 'Satelit Satria-2 Berhasil Meluncur, Perluas Akses Internet di Papua',
      excerpt: 'Peluncuran satelit terbaru ini diharapkan dapat menghapus kesenjangan digital di wilayah tertinggal, terdepan, dan terluar.',
      content: 'Satelit Republik Indonesia (SATRIA-2) sukses diluncurkan dari Florida dan kini telah mencapai orbitnya. Satelit ini memiliki kapasitas dua kali lipat dari pendahulunya, yang akan difokuskan untuk menyediakan akses internet gratis di sekolah, puskesmas, dan kantor desa di wilayah Papua dan Maluku. Ini adalah langkah nyata menuju konektivitas nasional yang merata.',
      category: 'Teknologi',
      author: 'Dedi Kurniawan',
      date: '2026-02-06',
      imageUrl: 'https://picsum.photos/seed/satellite/800/450',
      readTime: '6 min'
    },
    {
      id: '14',
      title: 'Wayang Kulit Masuk Kurikulum Sekolah di Beberapa Negara ASEAN',
      excerpt: 'Seni pertunjukan tradisional Indonesia ini mulai dipelajari sebagai bagian dari pertukaran budaya regional.',
      content: 'Wayang Kulit kini tidak hanya dikenal di Indonesia. Beberapa negara tetangga mulai memasukkan pengenalan seni wayang ke dalam kurikulum seni budaya mereka. Hal ini merupakan hasil dari kerja sama erat antar menteri kebudayaan di ASEAN untuk saling mengenal warisan budaya masing-masing. Workshop pembuatan wayang juga menjadi kegiatan favorit di sekolah-sekolah tersebut.',
      category: 'Budaya',
      author: 'Sari Wahyuni',
      date: '2026-02-05',
      imageUrl: 'https://picsum.photos/seed/wayang/800/450',
      readTime: '4 min'
    },
    {
      id: '15',
      title: 'Sirkuit Mandalika Siap Gelar MotoGP Seri Pembuka Musim Depan',
      excerpt: 'Perbaikan fasilitas pendukung dan pengaspalan ulang lintasan telah selesai dilakukan sesuai standar FIM.',
      content: 'Sirkuit Internasional Mandalika di Lombok dipastikan akan menjadi tuan rumah seri pembuka MotoGP musim depan. Pengelola sirkuit menyatakan bahwa seluruh catatan dari musim lalu telah diperbaiki, termasuk peningkatan kapasitas tribun dan aksesibilitas menuju kawasan sirkuit. Penjualan tiket diprediksi akan habis dalam waktu singkat.',
      category: 'Olahraga',
      author: 'Bambang Susilo',
      date: '2026-02-04',
      imageUrl: 'https://picsum.photos/seed/mandalika/800/450',
      readTime: '5 min'
    },
    {
      id: '16',
      title: 'Program Makan Siang Gratis Mulai Diterapkan di Seluruh SD Negeri',
      excerpt: 'Inisiatif nasional ini bertujuan untuk meningkatkan gizi anak sekolah dan mendukung ekonomi lokal melalui penyediaan bahan pangan.',
      content: 'Pemerintah resmi memulai implementasi penuh program makan siang bergizi gratis untuk siswa Sekolah Dasar di seluruh Indonesia. Program ini bekerja sama dengan koperasi tani lokal untuk menyediakan bahan baku segar setiap harinya. Selain meningkatkan kesehatan siswa, program ini juga terbukti menggerakkan roda ekonomi di tingkat desa.',
      category: 'Nasional',
      author: 'Yanto Sudarsono',
      date: '2026-02-03',
      imageUrl: 'https://picsum.photos/seed/lunch/800/450',
      readTime: '5 min'
    },
    {
      id: '17',
      title: 'Bursa Karbon Indonesia Jadi yang Terbesar di Asia Tenggara',
      excerpt: 'Volume perdagangan kredit karbon di IDXCarbon terus meningkat seiring komitmen perusahaan menuju Net Zero Emission.',
      content: 'Indonesia kini memimpin pasar karbon di kawasan regional. Bursa Karbon Indonesia mencatatkan nilai transaksi yang melampaui ekspektasi analis pada tahun pertama operasionalnya. Sektor kehutanan dan energi terbarukan menjadi penyumbang utama kredit karbon yang diperdagangkan, menarik minat investor global yang ingin mengimbangi emisi mereka.',
      category: 'Ekonomi',
      author: 'Taufik Hidayat',
      date: '2026-02-02',
      imageUrl: 'https://picsum.photos/seed/carbon/800/450',
      readTime: '6 min'
    },
    {
      id: '18',
      title: 'Ilmuwan Indonesia Temukan Spesies Burung Baru di Hutan Papua',
      excerpt: 'Penemuan ini menambah daftar panjang kekayaan biodiversitas Indonesia yang perlu dilindungi dari ancaman kepunahan.',
      content: 'Tim peneliti dari BRIN berhasil mengidentifikasi spesies burung baru yang memiliki warna bulu unik di pedalaman hutan Papua. Burung yang diberi nama "Cendrawasih Nusantara" ini memiliki pola suara yang belum pernah tercatat sebelumnya. Penemuan ini menekankan pentingnya konservasi hutan primer sebagai benteng terakhir keanekaragaman hayati.',
      category: 'Teknologi',
      author: 'Dr. Irwan Saputra',
      date: '2026-02-01',
      imageUrl: 'https://picsum.photos/seed/bird/800/450',
      readTime: '4 min'
    },
    {
      id: '19',
      title: 'Kebaya Goes to UNESCO: Dukungan Masyarakat Terus Mengalir',
      excerpt: 'Kampanye untuk mendaftarkan kebaya sebagai warisan budaya takbenda dunia mendapatkan dukungan masif di media sosial.',
      content: 'Gerakan "Kebaya Goes to UNESCO" semakin kuat dengan partisipasi jutaan perempuan Indonesia yang mengunggah foto berkebaya. Pemerintah bersama beberapa negara tetangga telah resmi mengajukan nominasi bersama ini. Kebaya dianggap sebagai simbol identitas dan persatuan perempuan di kawasan Asia Tenggara yang memiliki akar sejarah yang sama.',
      category: 'Budaya',
      author: 'Anita Wijaya',
      date: '2026-01-31',
      imageUrl: 'https://picsum.photos/seed/kebaya/800/450',
      readTime: '3 min'
    },
    {
      id: '20',
      title: 'Tim Basket Putri Indonesia Juara SEA Games Tiga Kali Beruntun',
      excerpt: 'Dominasi tim basket putri di kawasan Asia Tenggara berlanjut setelah mengalahkan Thailand di partai final.',
      content: 'Prestasi gemilang kembali ditorehkan oleh tim nasional bola basket putri Indonesia. Dengan strategi permainan yang solid dan akurasi tembakan yang tinggi, mereka berhasil mempertahankan medali emas SEA Games untuk ketiga kalinya secara berturut-turut. Kemenangan ini menjadi bukti kemajuan signifikan pembinaan basket putri di tanah air.',
      category: 'Olahraga',
      author: 'Kevin Sanjaya',
      date: '2026-01-30',
      imageUrl: 'https://picsum.photos/seed/basketball/800/450',
      readTime: '5 min'
    }
  ];

  articles.push(...baseArticles);

  // Generate 80 more articles
  for (let i = 21; i <= count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const author = authors[Math.floor(Math.random() * authors.length)];
    const day = Math.floor(Math.random() * 28) + 1;
    const month = Math.floor(Math.random() * 2) + 1; // Jan or Feb 2026
    const date = `2026-0${month}-${day < 10 ? '0' + day : day}`;
    
    articles.push({
      id: i.toString(),
      title: `${category} Update: Perkembangan Terbaru di Indonesia ${i}`,
      excerpt: `Laporan mendalam mengenai situasi terkini di sektor ${category.toLowerCase()} Indonesia pada awal tahun 2026.`,
      content: `Ini adalah isi berita lengkap untuk artikel nomor ${i}. Indonesia terus mengalami transformasi besar di berbagai sektor. Di bidang ${category.toLowerCase()}, pemerintah dan swasta bekerja sama untuk menciptakan ekosistem yang lebih baik. Tantangan global tetap ada, namun dengan inovasi dan kerja keras, bangsa ini optimis menatap masa depan. Detail lebih lanjut akan terus diperbarui seiring berjalannya waktu.`,
      category,
      author,
      date,
      imageUrl: `https://picsum.photos/seed/news${i}/800/450`,
      readTime: `${Math.floor(Math.random() * 5) + 3} min`
    });
  }

  return articles;
};

export const newsData: NewsArticle[] = generateArticles(100);
