export type WorkCategory =
  | 'News Writing Portfolio'
  | 'Field Reporting Experience'
  | 'Digital Content Creation';

export interface SkillItem {
  id: string;
  index: string;
  title: string;
  subtitleId: string;
  description: string;
  relatedCategory: WorkCategory;
}

export interface PersonalityTrait {
  index: string;
  title: string;
  description: string;
}

export interface WorkItem {
  id: string;
  category: WorkCategory;
  featured?: boolean;
  title: string;
  context: string;
  date: string;
  role: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  excerptHeading: string;
  excerptParagraphs: string[];
  highlights: string[];
  tools: string[];
}

export const PROFILE = {
  name: 'Qisthina Jamalina Yahnah',
  shortName: 'Qisthina.',
  major: 'Public Relations and Digital Communication',
  majorId: 'Humas dan Komunikasi Digital',
  university: 'Universitas Negeri Jakarta (UNJ)',
  city: 'Jakarta, Indonesia',
  email: 'ninilbulubulu@gmail.com',
  linkedinName: 'Qisthina Jamalina Yahnah',
  linkedinUrl:
    'https://www.linkedin.com/search/results/all/?keywords=Qisthina%20Jamalina%20Yahnah',
  heroImage: '/src/assets/images/hero_qisthina_portrait_1796100998811.jpg',
  heroImageAlt:
    'Potret Qisthina Jamalina Yahnah memegang buku catatan liputan dengan blazer dusty pink',
};

export const HERO_METRICS = [
  {
    value: '06',
    label: 'Keahlian Inti',
    note: 'Penulisan berita hingga komunikasi digital',
  },
  {
    value: '25+',
    label: 'Naskah & Liputan',
    note: 'Artikel feature, rilis pers, dan laporan lapangan',
  },
  {
    value: '100%',
    label: 'Tepat Tenggat',
    note: 'Disiplin redaksi tanpa drama menit terakhir',
  },
  {
    value: 'UNJ',
    label: 'Basis Akademik',
    note: 'Humas & Komunikasi Digital, Jakarta',
  },
];

export const PERSONALITY_TRAITS: PersonalityTrait[] = [
  {
    index: '01',
    title: 'Disiplin',
    description:
      'Tenggat redaksi dan jadwal tayang adalah janji. Setiap naskah melewati riset, verifikasi fakta, dan penyuntingan sebelum masuk meja editor.',
  },
  {
    index: '02',
    title: 'Ramah',
    description:
      'Narasumber selalu merasa nyaman diajak bercerita—mulai dari mahasiswa di selasar kampus hingga pemangku kepentingan di ruang konferensi.',
  },
  {
    index: '03',
    title: 'Komunikatif',
    description:
      'Terbiasa menjembatani gagasan teknis agar mudah dipahami publik, baik lewat wawancara tatap muka, siaran pers, maupun koordinasi tim.',
  },
  {
    index: '04',
    title: 'Kreatif',
    description:
      'Mencari sudut pandang segar untuk topik yang tampak biasa saja, lalu mengemasnya dalam format teks dan visual yang memikat.',
  },
  {
    index: '05',
    title: 'Humoris',
    description:
      'Percaya bahwa ruang redaksi dan kerja tim tetap bisa hangat dan penuh tawa ringan tanpa mengurangi ketajaman serta profesionalitas kerja.',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'news-writing',
    index: '01',
    title: 'News Writing',
    subtitleId: 'Penulisan Berita Cepat & Akurat',
    description:
      'Menyusun berita straight news dan siaran pers berstandar 5W+1H dengan piramida terbalik yang padat, lugas, dan siap terbit.',
    relatedCategory: 'News Writing Portfolio',
  },
  {
    id: 'article-writing',
    index: '02',
    title: 'Article Writing',
    subtitleId: 'Artikel Feature & Opini Naratif',
    description:
      'Mengolah isu sosial, pendidikan, dan gaya hidup kampus menjadi bacaan mendalam yang tetap renyah diikuti dari paragraf pertama.',
    relatedCategory: 'News Writing Portfolio',
  },
  {
    id: 'journalism',
    index: '03',
    title: 'Journalism',
    subtitleId: 'Etika Pers & Riset Berbasis Data',
    description:
      'Menerapkan verifikasi berimbang, penelusuran arsip, serta kode etik jurnalistik dalam setiap proses pengumpulan hingga penayangan berita.',
    relatedCategory: 'Field Reporting Experience',
  },
  {
    id: 'field-reporting',
    index: '04',
    title: 'Field Reporting',
    subtitleId: 'Liputan Lapangan & Wawancara Langsung',
    description:
      'Sigap menangkap atmosfer peristiwa, menyiapkan daftar pertanyaan kritis namun ramah, dan mengirim laporan situasi secara real-time.',
    relatedCategory: 'Field Reporting Experience',
  },
  {
    id: 'content-creation',
    index: '05',
    title: 'Content Creation',
    subtitleId: 'Produksi Konten Visual & Editorial',
    description:
      'Merancang konsep visual, naskah reels, dan carousel informatif yang selaras dengan identitas audiens muda masa kini.',
    relatedCategory: 'Digital Content Creation',
  },
  {
    id: 'digital-communication',
    index: '06',
    title: 'Digital Communication',
    subtitleId: 'Strategi Humas & Kampanye Digital',
    description:
      'Mengelola kalender editorial, pesan kunci kehumasan, dan interaksi audiens lintas kanal digital secara terukur dan konsisten.',
    relatedCategory: 'Digital Content Creation',
  },
];

export const WORK_CATEGORIES: Array<'Semua Karya' | WorkCategory> = [
  'Semua Karya',
  'News Writing Portfolio',
  'Field Reporting Experience',
  'Digital Content Creation',
];

export const WORKS: WorkItem[] = [
  {
    id: 'news-writing-literasi-kampus',
    category: 'News Writing Portfolio',
    featured: true,
    title: 'News Writing Portfolio — Seri Berita & Artikel Feature Pendidikan Tinggi',
    context: 'Media Kampus & Siaran Pers Humas',
    date: '2025 – 2026',
    role: 'Penulis Berita & Editor Naskah',
    summary:
      'Kumpulan naskah berita aktual, liputan kebijakan akademik, dan artikel feature human-interest seputar kehidupan mahasiswa Jakarta.',
    image: '/src/assets/images/work_news_writing_1796100999654.jpg',
    imageAlt:
      'Meja kerja editorial berisi naskah artikel cetak, buku catatan jurnalis, dan map dusty pink',
    excerptHeading: 'Cuplikan Naskah Utama: Di Balik Ruang Belajar Malam Mahasiswa Urban',
    excerptParagraphs: [
      'Pukul sembilan malam di sudut ruang baca Rawamangun, deretan gelas kopi dingin menemani mahasiswa yang sedang memburu tenggat tugas akhir dan proyek komunitas. Fenomena ruang belajar komunal kini bergeser menjadi titik temu kolaborasi lintas jurusan.',
      'Melalui wawancara dengan delapan mahasiswa dan pengelola perpustakaan kampus, naskah ini memotret bagaimana fasilitas ramah diskusi dan akses digital berperan besar menjaga ritme produktivitas mahasiswa tanpa kehilangan sisi kebersamaan.',
    ],
    highlights: [
      'Menulis 12+ naskah straight news dan 6 artikel feature mendalam dengan rata-rata waktu penyelesaian di bawah 4 jam per liputan.',
      'Menyusun siaran pers kegiatan kemahasiswaan dengan struktur lead yang langsung siap dikutip media lokal.',
      'Menjaga akurasi kutipan narasumber melalui rekaman terstruktur dan konfirmasi ulang sebelum tayang.',
    ],
    tools: ['Piramida Terbalik', 'Fact-Checking', 'Penyuntingan Bahasa Indonesia (EYD V)', 'Press Release'],
  },
  {
    id: 'field-reporting-forum-media',
    category: 'Field Reporting Experience',
    featured: true,
    title: 'Field Reporting Experience — Liputan Forum Media & Diskusi Publik Jakarta',
    context: 'Liputan Lapangan Langsung',
    date: '2025',
    role: 'Reporter Lapangan & Pewawancara',
    summary:
      'Pengalaman turun langsung ke lokasi acara untuk wawancara doorstop, pencatatan kronologi peristiwa, dan pengiriman laporan cepat ke tim redaksi.',
    image: '/src/assets/images/work_field_reporting_1796100999744.jpg',
    imageAlt:
      'Reporter muda melakukan wawancara langsung dengan mikrofon dan buku catatan di forum media mahasiswa',
    excerptHeading: 'Catatan Lapangan: Menjaga Ketenangan Saat Narasumber Terburu-Buru',
    excerptParagraphs: [
      'Di sela jadwal panel yang padat, kesempatan wawancara tatap muka sering kali hanya berdurasi tiga hingga lima menit. Kuncinya ada pada persiapan riset sebelum berangkat dan kemampuan mencairkan suasana sejak kalimat pembuka.',
      'Dengan pendekatan yang ramah dan pertanyaan inti yang sudah dirangkum dalam poin singkat, liputan menghasilkan kutipan eksklusif mengenai tantangan literasi media bagi generasi Z di era arus informasi serba cepat.',
    ],
    highlights: [
      'Melakukan wawancara langsung dengan pembicara forum, panitia inti, dan peserta untuk sudut pandang berimbang.',
      'Mengirimkan ringkasan poin berita (live brief) dalam 20 menit setelah sesi panel berakhir.',
      'Mendokumentasikan kutipan verbatim serta detail visual lokasi untuk memperkaya naskah liputan.',
    ],
    tools: ['Wawancara Doorstop', 'Perekaman & Transkrip Cepat', 'Live Field Notes', 'Etika Jurnalistik'],
  },
  {
    id: 'digital-content-kampanye-humas',
    category: 'Digital Content Creation',
    featured: true,
    title: 'Digital Content Creation — Kampanye Komunikasi Digital & Kalender Editorial',
    context: 'Proyek Humas & Komunikasi Digital UNJ',
    date: '2025 – 2026',
    role: 'Content Strategist & Copywriter',
    summary:
      'Perancangan strategi konten multi-format mulai dari naskah micro-blogging, carousel edukasi, hingga video pendek bernuansa ramah dan komunikatif.',
    image: '/src/assets/images/work_digital_content_1796101000551.jpg',
    imageAlt:
      'Meja kreatif dengan laptop berisi kalender konten, kamera mirrorless, dan kartu storyboard bernuansa dusty pink',
    excerptHeading: 'Strategi Konten: Mengubah Topik Akademik Jadi Obrolan yang Dekat',
    excerptParagraphs: [
      'Tantangan utama komunikasi kehumasan kampus bukan kekurangan informasi, melainkan bagaimana pesan penting tidak terasa kaku seperti pengumuman papan mading tahun 90-an.',
      'Dengan meramu gaya bahasa komunikatif, sisipan humor yang relevan dengan keseharian mahasiswa, serta alur visual yang bersih, serial konten edukasi literasi digital berhasil mendorong partisipasi diskusi aktif di kolom komentar.',
    ],
    highlights: [
      'Menyusun kalender editorial bulanan yang memadukan pilar edukasi, informasi kegiatan, dan konten human-interest.',
      'Menulis hook, caption interaktif, serta naskah storyboard video pendek berdurasi 45–60 detik.',
      'Mengevaluasi performa keterlibatan audiens setiap pekan untuk menyesuaikan jam tayang dan gaya penyampaian.',
    ],
    tools: ['Editorial Calendar', 'Copywriting Kreatif', 'Storyboard Reels', 'Audit Interaksi Digital'],
  },
  {
    id: 'news-writing-rubrik-opini',
    category: 'News Writing Portfolio',
    featured: false,
    title: 'Rubrik Opini & Esai Populer: Humas di Tengah Tren Budaya Cepat',
    context: 'Artikel Reflektif & Analisis Media',
    date: '2026',
    role: 'Penulis Artikel',
    summary:
      'Artikel analitis yang mengulas bagaimana praktisi humas muda menyeimbangkan kecepatan tren media sosial dengan kredibilitas pesan.',
    excerptHeading: 'Tesis Utama: Viral Bukan Tujuan Akhir Kehumasan',
    excerptParagraphs: [
      'Di tengah derasnya konten singkat, kepercayaan publik tetap dibangun oleh kejelasan fakta dan konsistensi suara merek. Kecepatan merespons tren perlu dibarengi ketelitian memeriksa konteks sosial agar pesan tidak berbalik menjadi krisis komunikasi.',
      'Artikel ini menawarkan kerangka sederhana tiga langkah sebelum tim komunikasi merilis konten responsif: cek relevansi audiens, uji sensitivitas bahasa, dan pastikan pesan inti tetap utuh.',
    ],
    highlights: [
      'Struktur argumentasi berbasis contoh kasus komunikasi digital terkini di Indonesia.',
      'Bahasa ringan yang ramah dibaca mahasiswa maupun praktisi komunikasi pemula.',
    ],
    tools: ['Article Writing', 'Analisis Wacana Media', 'Penyuntingan Opini'],
  },
  {
    id: 'field-reporting-liputan-komunitas',
    category: 'Field Reporting Experience',
    featured: false,
    title: 'Liputan Khusus Komunitas Literasi & Ruang Kreatif Jakarta Timur',
    context: 'Feature Lapangan Independen',
    date: '2025',
    role: 'Reporter & Penulis Feature',
    summary:
      'Penelusuran langsung kegiatan taman baca dan komunitas kreatif anak muda di sekitar Rawamangun hingga Jakarta Timur.',
    excerptHeading: 'Suara dari Lapangan: Menghidupkan Kebiasaan Membaca di Akhir Pekan',
    excerptParagraphs: [
      'Setiap Minggu pagi, sekelompok relawan muda menggelar tikar dan rak buku portabel di sudut taman kota. Tidak ada panggung megah—hanya obrolan santai tentang buku fiksi, resensi singkat, dan tawa anak-anak yang baru mengenal cerita bergambar.',
      'Pendekatan observasi partisipatif membuat wawancara mengalir alami, melahirkan kisah inspiratif tentang ketekunan komunitas menjaga nyala literasi di tengah kota.',
    ],
    highlights: [
      'Observasi lapangan selama 4 jam dengan wawancara mendalam kepada 5 penggerak komunitas.',
      'Menghasilkan naskah feature deskriptif lengkap dengan rincian suasana dan kutipan langsung.',
    ],
    tools: ['Observasi Lapangan', 'Wawancara Mendalam', 'Feature Storytelling'],
  },
  {
    id: 'digital-content-panduan-pr',
    category: 'Digital Content Creation',
    featured: false,
    title: 'Serial Konten Edukasi: Kamus Mini Anak Humas & Komunikasi Digital',
    context: 'Serial Micro-Content Media Sosial',
    date: '2026',
    role: 'Kreator Konsep & Penulis Naskah',
    summary:
      'Serial konten bergaya santai dan sedikit humoris yang menerjemahkan istilah-istilah PR seperti press kit, media monitoring, hingga crisis response.',
    excerptHeading: 'Konsep Serial: Belajar Istilah Humas Tanpa Mengantuk',
    excerptParagraphs: [
      'Banyak mahasiswa baru mengira kerja Humas hanya soal senyum di depan kamera. Lewat serial 6 episode berjudul "Kamus Mini Anak Humas", setiap slide mengupas realitas di balik layar—mulai dari menyusun media list hingga menjaga nada bicara saat menangani keluhan publik.',
      'Sentuhan humor ringan di setiap penutup slide menjadikan materi kuliah terasa lebih membumi dan mudah diingat.',
    ],
    highlights: [
      'Merancang 6 konsep slide edukatif dengan struktur hook–penjelasan–contoh nyata–punchline ringan.',
      'Menjaga konsistensi visual bernuansa putih dan soft pink yang rapi di layar ponsel.',
    ],
    tools: ['Content Creation', 'Micro-Copywriting', 'Visual Storytelling'],
  },
];
