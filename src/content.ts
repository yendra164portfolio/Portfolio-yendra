import type { ImageKey } from './lib/images'

export const SITE = {
  name: 'Yendra kana',
  tagline: 'Pelajaran desain berani dari yendra',
  teacher: 'Yendra kana',
  teacherFirst: 'Yendra',
  email: 'yendra960@gmail.com',
  year: 2026,
}

export type NavKey = 'course' | 'lessons' | 'articles' | 'about' | 'newsletter'
export const NAV: { key: NavKey; label: string; to: string }[] = [
  { key: 'course', label: 'Keahlian', to: '/course' },
  { key: 'lessons', label: 'Pengalaman', to: '/experience' },
  { key: 'articles', label: 'Karya', to: '/articles' },
  { key: 'about', label: 'Tentang saya', to: '/about' },
  { key: 'newsletter', label: 'Kontak', to: '/newsletter' },
]

export const HERO = {
  title: ['Ini Yendra', 'Aku suka Perbaiki masalah.'],
  body: 'Saya sebagai seorang Web Developer yang berani. Saya suka membuat solusi yang inovatif dan memecahkan masalah.',
  ctaPrimary: 'Lihat keahlian',
  ctaSecondary: 'Lihat detail teknologi',
  notes: {
    me: 'Nah, itu aku!',
    shirt: 'Aku ganteng kan?',
  },
}

export const STRIP = ['Laravel', 'Mysql', 'php', 'JavaScript','React', 'Tailwind', 'Bootstrap', 'CSS', 'HTML', 'Github', 'Figma',]

export const HOME = {
  courseKicker: 'Keahlian teknis',
  courseTitle: 'Teknologi yang saya kuasai',
  courseBody: 'Berikut beberapa teknologi yang saya gunakan untuk membangun antarmuka, aplikasi web, dan layanan backend.',
  courseCta: 'Lihat semua keahlian',
  freeNote: 'Pilih teknologi untuk melihat penjelasannya.',
  stats: [
    { value: '17', label: 'teknologi' },
    { value: '5', label: 'kelompok keahlian' },
  ],
  articlesKicker: 'Catatan terbaru',
  articlesTitle: 'Artikel terbaru',
  articlesCta: 'Semua artikel',
  quotesTitle: 'Kata mereka',
  quotes: [
    { quote: 'Penjelasan teknisnya rapi dan mudah diikuti. Saya bisa memahami alur pengerjaan dari struktur tampilan sampai logika aplikasi.', name: 'Rekan proyek', role: 'Pengembang web' },
    { quote: 'Yendra mampu mengubah kebutuhan menjadi tampilan yang jelas, responsif, dan nyaman digunakan.', name: 'Pengguna aplikasi', role: 'Kolaborator proyek' },
    { quote: 'Struktur kodenya teratur dan komunikasinya membantu saat menyelesaikan masalah teknis bersama.', name: 'Anggota tim', role: 'Programmer' },
  ],
  newsletterTitle: 'Satu email penuh ide setiap dua minggu',
  newsletterBody: 'Satu trik, satu bedah situs, dan satu lelucon garing. Berhenti berlangganan kapan saja—aku nggak akan terlalu sedih.',
}

type ExperienceItem = { title: string; image: ImageKey; alt: string; description: string }

export const EXPERIENCE: {
  title: string
  intro: string
  projectsTitle: string
  projects: ExperienceItem[]
  internshipTitle: string
  internship: ExperienceItem[]
  backToSkills: string
} = {
  title: 'Pengalaman saya',
  intro: 'Di sini saya membagikan proyek yang pernah saya kerjakan dan pengalaman Praktik Kerja Lapangan (PKL). Rincian ini masih sementara dan akan saya lengkapi.',
  projectsTitle: 'Proyek yang saya kerjakan',
  projects: [
    {
      title: 'Proyek pengembangan web',
      image: 'coverCourse',
      alt: 'Ilustrasi teknologi web dan keahlian pengembangan',
      description: 'Bagian ini akan saya lengkapi dengan nama proyek, tujuan, fitur yang saya kerjakan, teknologi yang digunakan, dan hasil akhirnya.',
    },
  ],
  internshipTitle: 'Pengalaman PKL',
  internship: [
    {
      title: 'Praktik Kerja Lapangan',
      image: 'portrait',
      alt: 'Potret Yendra',
      description: 'Bagian ini akan saya lengkapi dengan nama tempat PKL, periode, tugas yang dikerjakan, teknologi yang digunakan, dan hal yang saya pelajari.',
    },
  ],
  backToSkills: 'Kembali ke daftar keahlian',
}

/* ------------------------------------------------------------------ Course */

export type Lesson = {
  slug: string
  title: string
  minutes: number
  free?: boolean
  summary: string
  notes: string[]
  takeaways: string[]
}
export type Module = { id: string; title: string; blurb: string; lessons: Lesson[] }

const skill = (slug: string, title: string, summary: string, notes: string[], takeaways: string[], free = false): Lesson => ({
  slug,
  title,
  minutes: 3,
  free: free || undefined,
  summary,
  notes,
  takeaways,
})

export const MODULES: Module[] = [
  {
    id: 'm1',
    title: 'Frontend dan antarmuka web',
    blurb: 'Teknologi untuk membangun struktur, tampilan, dan interaksi pada halaman web.',
    lessons: [
      skill('html', 'HTML', 'HTML menyusun struktur halaman seperti judul, paragraf, gambar, tautan, dan formulir. Elemen semantik membantu browser dan pembaca layar memahami fungsi setiap bagian.', ['HTML adalah bahasa markup yang menjadi kerangka halaman web. Elemen seperti header, nav, main, section, dan footer membuat struktur konten lebih jelas.', 'Dalam pembuatan situs, struktur HTML yang baik menjadi dasar untuk styling dengan CSS dan interaksi dengan JavaScript.'], ['Menyusun halaman dengan elemen semantik', 'Membuat tautan, gambar, dan formulir', 'Menambahkan teks alternatif yang bermakna'], true),
      skill('css', 'CSS', 'CSS mengatur tampilan halaman, termasuk warna, tipografi, jarak, dan tata letak. CSS juga digunakan untuk membuat tampilan responsif di berbagai ukuran layar.', ['CSS memisahkan presentasi visual dari struktur HTML. Flexbox dan Grid membantu menyusun elemen, sementara media query dan unit relatif membantu menyesuaikan layout.', 'Variabel CSS dapat menyimpan nilai warna, ukuran, dan jarak agar gaya antarkomponen konsisten.'], ['Mengatur warna dan tipografi', 'Membuat layout dengan Flexbox dan Grid', 'Menyesuaikan tampilan untuk ponsel dan desktop'], true),
      skill('tailwind-css', 'Tailwind CSS', 'Tailwind CSS menyediakan kelas utilitas untuk menyusun tampilan langsung di markup. Pendekatan ini membantu membangun komponen dengan gaya yang konsisten dan responsif.', ['Kelas seperti flex, rounded, dan text-center mewakili aturan CSS yang spesifik. Varian breakpoint memungkinkan gaya berubah sesuai lebar layar.', 'Konfigurasi tema dapat digunakan untuk menyatukan warna, tipografi, dan jarak yang dipakai di seluruh situs.'], ['Menyusun UI dengan kelas utilitas', 'Mengatur gaya responsif berdasarkan breakpoint', 'Menjaga konsistensi melalui token tema'], true),
      skill('javascript', 'JavaScript', 'JavaScript menambahkan logika dan interaksi pada situs, seperti menu, validasi formulir, perubahan konten, dan komunikasi dengan API.', ['JavaScript dapat merespons aksi pengguna melalui event, mengelola data, dan memperbarui tampilan halaman. Sintaks async/await membantu menangani proses asinkron seperti permintaan API.', 'Kode yang dibagi menjadi fungsi dan modul lebih mudah diuji, dibaca, dan dikembangkan.'], ['Menangani event dan interaksi pengguna', 'Mengolah data formulir', 'Mengambil data dari API secara asinkron'] ,true),
      skill('react', 'React', 'React membantu membangun antarmuka dari komponen yang dapat digunakan kembali. Props dan state digunakan untuk mengatur data serta perubahan tampilan.', ['Komponen React membagi antarmuka menjadi bagian-bagian kecil yang memiliki tanggung jawab jelas. Props mengirim data ke komponen, sedangkan state menyimpan data yang dapat berubah.', 'Hooks seperti useState dan useEffect membantu mengelola state serta efek samping dalam komponen fungsional.'], ['Membuat komponen yang dapat digunakan ulang', 'Mengirim data dengan props', 'Mengelola state dan efek dengan hooks']),
    ],
  },
  {
    id: 'm2',
    title: 'Backend dan framework PHP',
    blurb: 'Teknologi untuk memproses data, aturan aplikasi, dan permintaan dari pengguna.',
    lessons: [
      skill('php', 'PHP', 'PHP adalah bahasa pemrograman sisi server untuk memproses permintaan, menjalankan logika aplikasi, dan menghasilkan data atau halaman web.', ['Kode PHP berjalan di server, sehingga cocok untuk menangani formulir, sesi pengguna, autentikasi, dan komunikasi dengan database.', 'PHP juga menjadi fondasi framework seperti Laravel dan ekosistem paket yang dikelola melalui Composer.'], ['Memproses data dari formulir', 'Membuat logika aplikasi di sisi server', 'Menghubungkan aplikasi ke database']),
      skill('laravel', 'Laravel', 'Laravel adalah framework PHP untuk membangun aplikasi web dengan struktur yang teratur. Fitur seperti routing, controller, middleware, validasi, dan autentikasi membantu pengembangan aplikasi.', ['Laravel menggunakan pola MVC untuk memisahkan data, tampilan, dan alur aplikasi. Route menerima permintaan, controller mengatur proses, lalu model berinteraksi dengan data.', 'Laravel menyediakan banyak fitur siap pakai, termasuk validasi formulir, middleware, pengelolaan sesi, dan pembuatan API.'], ['Mengatur route dan controller', 'Memvalidasi input pengguna', 'Membuat fitur aplikasi dan endpoint API']),
      skill('eloquent-orm', 'Laravel Eloquent', 'Eloquent adalah ORM bawaan Laravel untuk membaca dan mengubah data database melalui model PHP, tanpa harus menulis SQL untuk setiap operasi.', ['Setiap model Eloquent biasanya mewakili tabel database. Query builder membantu mencari dan memperbarui data, sedangkan relasi menghubungkan model seperti pengguna dan artikel.', 'Eloquent dapat digunakan untuk operasi CRUD, relasi antar tabel, dan penyaringan data dengan sintaks yang mudah dibaca.'], ['Membuat model untuk tabel', 'Menjalankan operasi CRUD', 'Mengatur relasi antar model']),
    ],
  },
  {
    id: 'm3',
    title: 'Database',
    blurb: 'Penyimpanan, pengelolaan, dan pencarian data aplikasi.',
    lessons: [
      skill('mysql', 'MySQL', 'MySQL adalah sistem database relasional untuk menyimpan data dalam tabel yang saling terhubung dan mengambilnya menggunakan SQL.', ['Struktur tabel, primary key, dan foreign key membantu menjaga hubungan serta konsistensi data. Query SQL digunakan untuk menambah, membaca, memperbarui, dan menghapus data.', 'MySQL sering digunakan bersama aplikasi PHP untuk menyimpan akun, konten, transaksi, dan data lainnya.'], ['Menyusun tabel dan relasi', 'Menulis query untuk mengelola data', 'Menggunakan indeks untuk membantu pencarian']),
      skill('phpmyadmin', 'phpMyAdmin', 'phpMyAdmin adalah antarmuka berbasis web untuk mengelola database MySQL, menjalankan query, serta melihat struktur dan isi tabel.', ['Melalui phpMyAdmin, pengembang dapat membuat database, mengatur tabel, mengimpor atau mengekspor data, dan menjalankan SQL tanpa harus selalu memakai terminal.', 'Alat ini membantu pemeriksaan data saat pengembangan lokal, tetapi akses produksi tetap perlu diamankan dengan baik.'], ['Membuat dan mengatur database', 'Menjalankan query SQL', 'Mengimpor, mengekspor, dan memeriksa data']),
    ],
  },
  {
    id: 'm4',
    title: 'Alat pengembangan',
    blurb: 'Aplikasi dan layanan yang membantu proses menulis, menjalankan, dan mengelola kode.',
    lessons: [
      skill('vscode', 'Visual Studio Code', 'Visual Studio Code adalah editor kode untuk menulis dan meninjau proyek. Ekstensi, terminal terintegrasi, dan fitur pencarian membantu pekerjaan pengembangan sehari-hari.', ['VS Code mendukung banyak bahasa pemrograman dan dapat diperluas dengan ekstensi. Fitur seperti IntelliSense, pencarian lintas berkas, dan debugging membantu memahami proyek.', 'Terminal terintegrasi memungkinkan perintah pengembangan dijalankan tanpa berpindah aplikasi.'], ['Mengedit dan menavigasi kode', 'Memakai ekstensi sesuai teknologi proyek', 'Menjalankan perintah melalui terminal terintegrasi']),
      skill('laragon', 'Laragon', 'Laragon menyediakan lingkungan pengembangan lokal untuk menjalankan aplikasi web PHP dan database di komputer sendiri.', ['Lingkungan lokal memudahkan pengembangan dan pengujian tanpa langsung menerbitkan aplikasi ke internet. Laragon dapat mengelola layanan seperti PHP dan MySQL.', 'Konfigurasi lokal perlu disesuaikan dengan kebutuhan proyek dan versi layanan yang digunakan.'], ['Menjalankan aplikasi PHP secara lokal', 'Mengelola layanan pengembangan lokal', 'Menguji perubahan sebelum deployment']),
      skill('composer', 'Composer', 'Composer adalah pengelola dependensi PHP. Composer memasang paket yang dibutuhkan proyek dan membantu memuat kelas secara otomatis.', ['Daftar dependensi proyek disimpan dalam composer.json, sedangkan composer.lock mencatat versi paket yang dipasang agar lingkungan pengembangan lebih konsisten.', 'Laravel dan banyak pustaka PHP menggunakan Composer untuk memasang komponen serta mengelola pembaruan.'], ['Memasang paket PHP', 'Mengelola versi dependensi', 'Memakai autoload untuk kelas proyek']),
      skill('docker', 'Docker', 'Docker menjalankan aplikasi dan layanan pendukung di dalam container, sehingga konfigurasi lingkungan pengembangan dapat dibagikan dan digunakan kembali.', ['Container mengemas aplikasi bersama dependensi dan konfigurasi yang diperlukan. Docker Compose dapat menjalankan beberapa layanan, misalnya aplikasi, database, dan cache.', 'Konfigurasi container yang jelas membantu mengurangi perbedaan lingkungan antar komputer.'], ['Menjalankan aplikasi dalam container', 'Mengatur beberapa layanan dengan Docker Compose', 'Menjaga lingkungan pengembangan tetap konsisten']),
    ],
  },
  {
    id: 'm5',
    title: 'Desain, kolaborasi, dan pengujian API',
    blurb: 'Alat untuk merancang antarmuka, mengelola perubahan kode, dan menguji layanan.',
    lessons: [
      skill('figma', 'Figma', 'Figma digunakan untuk merancang antarmuka, menyusun wireframe, dan membuat prototipe yang dapat ditinjau sebelum pengembangan dimulai.', ['Komponen dan styles membantu menjaga elemen desain tetap konsisten. Prototipe dapat menunjukkan alur antarhalaman dan perilaku dasar antarmuka.', 'File desain juga dapat dipakai untuk mengomunikasikan ukuran, warna, tipografi, dan aset kepada pengembang.'], ['Membuat wireframe dan rancangan UI', 'Membangun prototipe alur pengguna', 'Menyiapkan komponen dan styles desain']),
      skill('github', 'GitHub', 'GitHub menyediakan tempat untuk menyimpan repositori Git secara daring dan mendukung kolaborasi melalui branch, pull request, dan issue.', ['Git mencatat perubahan kode dari waktu ke waktu. GitHub menambahkan sarana untuk membagikan repositori, meninjau perubahan, serta mendiskusikan pekerjaan.', 'Riwayat commit yang teratur membantu melacak alasan dan dampak perubahan pada proyek.'], ['Menyimpan dan membagikan repositori', 'Mengelola branch dan riwayat commit', 'Meninjau perubahan melalui pull request']),
      skill('postman', 'Postman', 'Postman membantu mengirim permintaan ke API dan memeriksa responsnya tanpa harus membuat antarmuka terlebih dahulu.', ['Permintaan API dapat disusun dengan metode seperti GET, POST, PUT, dan DELETE, beserta header, parameter, dan body.', 'Environment Postman membantu menyimpan variabel seperti alamat server dan token uji sehingga permintaan lebih mudah digunakan kembali.'], ['Menguji endpoint API dan metode HTTP', 'Mengirim header, parameter, dan body', 'Memeriksa status serta isi respons']),
    ],
  },
]

export const ALL_LESSONS = MODULES.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title })))
export const COURSE_MINUTES = ALL_LESSONS.reduce((s, l) => s + l.minutes, 0)

export const COURSE = {
  kicker: 'Teknologi yang saya gunakan',
  title: 'Keahlian saya',
  body: 'Saya adalah seorang Web Developer yang memiliki ketertarikan dalam membangun aplikasi web modern, inovatif, dan responsif. Saya senang mengeksplorasi teknologi, mengembangkan solusi digital, serta memecahkan berbagai permasalahan melalui pemrograman.',
  ctaPrimary: 'Daftar sekarang',
  ctaSecondary: 'Coba pelajaran gratis',
  curriculumTitle: 'Keahlian teknis',
  curriculumBody: 'Pilih kategori untuk melihat teknologi yang saya gunakan dan penjelasan singkat tentang fungsi serta penerapannya.',
  progressLabel: 'Progresmu',
  expandAll: 'Buka semua',
  collapseAll: 'Tutup semua',
  freeBadge: 'Gratis',
  lockedLabel: 'Terkunci',
  doneLabel: 'Selesai',
  pricingTitle: 'Pilih gantengan mana',
  faqTitle: 'Pertanyaan tentang keahlian saya',
  enrolledNote: 'Kamu sudah terdaftar. Semua pelajaran terbuka.',
  enrolledButton: 'Sudah terdaftar',
  startCta: 'Mulai pelajaran pertama',
  facts: (lessons: number, modules: number, minutes: number) => [`${lessons} pelajaran`, `${modules} modul`, `${Math.floor(minutes / 60)} jam ${minutes % 60} menit video`, '4.180 peserta'],
  moduleMeta: (blurb: string) => blurb,
  enrolPlan: (plan: string) => `Daftar sekarang: ${plan}`,
}

export type Plan = { id: 'solo' | 'studio'; name: string; price: number; note: string; features: string[]; featured?: boolean }
export const PLANS: Plan[] = [
  { id: 'solo', name: 'Yendra', price: 149, note: 'Bayar sekali, akses selamanya', features: ['Semua 20 pelajaran video', 'Berkas proyek yang bisa diunduh', 'Akses ke galeri peserta', 'Pembaruan selamanya'] },
  { id: 'studio', name: 'Jefri Nichol', price: 349, note: 'Bayar sekali, termasuk sesi ulasan', featured: true, features: ['Semua yang ada di paket Mandiri', 'Dua sesi ulasan langsung bersama Pip', 'Ulasan proyek akhir dalam bentuk video', 'Lisensi tim hingga 5 orang'] },
]

export type RatingProfileId = 'yendra' | 'jefri'
export const RATING_PROFILES: { id: RatingProfileId; name: string; image: ImageKey }[] = [
  { id: 'yendra', name: 'Yendra', image: 'portrait' },
  { id: 'jefri', name: 'Jefri Nichol', image: 'jefri' },
]

export const RATING_COPY = {
  title: 'Pilih profil favoritmu',
  ratingLabel: (name: string, value: number) => `Beri ${value} dari 5 bintang untuk ${name}`,
  prompt: 'Pilih bintang sesuai pendapatmu.',
  feedback: (name: string, value: number) => {
    if (value === 5) return `Wah, terima kasih banyak sudah memberi 5 bintang untuk ${name}! Senang banget kamu suka.`
    if (value === 4) return `Makasih banyak sudah kasih 4 bintang untuk ${name}!`
    if (value === 3) return `Terima kasih sudah memberi 3 bintang untuk ${name}. Masukanmu berarti!`
    if (value === 2) return `Makasih sudah kasih 2 bintang untuk ${name}. Aku akan terus belajar dan berkembang.`
    return `Terima kasih sudah jujur memberi 1 bintang untuk ${name}. Aku akan menjadikannya motivasi untuk terus memperbaiki diri!`
  },
  // localOnly: 'Rating hanya tampil di halaman ini dan tidak disimpan atau dihitung secara global.',
}

export const FAQ = [
  { q: 'Apa fokus saya sebagai web developer?', a: 'Saya berfokus membangun website dan aplikasi web, mulai dari tampilan yang digunakan pengunjung hingga logika backend dan pengelolaan data.' },
  { q: 'Teknologi apa yang saya gunakan?', a: 'Saya menggunakan HTML, CSS, Tailwind CSS, JavaScript, React, PHP, Laravel, Laravel Eloquent, dan MySQL. Saya juga memakai alat seperti Figma, GitHub, Composer, Docker, dan Postman.' },
  { q: 'Apakah saya mengerjakan tampilan dan backend?', a: 'Ya. Saya mempelajari pengembangan antarmuka website sekaligus proses backend, seperti mengolah data dan menghubungkan aplikasi ke database.' },
  { q: 'Apakah website yang saya buat bisa dibuka di ponsel?', a: 'Saya merancang tampilan agar menyesuaikan berbagai ukuran layar, sehingga konten tetap mudah dibaca dan digunakan di ponsel maupun komputer.' },
  { q: 'Bagaimana cara melihat penjelasan setiap keahlian?', a: 'Buka kategori di bagian Keahlian, lalu pilih teknologi yang ingin kamu ketahui. Setiap teknologi memiliki penjelasan dan contoh penerapannya.' },
]

export const ENROL = {
  title: 'Daftar kursus',
  nameLabel: 'Namamu',
  emailLabel: 'Alamat email',
  planLabel: 'Paket',
  submit: 'Daftar dan buka pelajaran',
  cancel: 'Nanti dulu',
  demoNote: 'Ini halaman pembayaran demo; tidak ada pembayaran yang diproses. Hubungkan penyedia pembayaranmu di Worker.',
  successTitle: 'Kamu berhasil terdaftar!',
  successBody: (ref: string) => `Semua pelajaran sudah terbuka. Nomor pendaftaranmu: ${ref}.`,
  successCta: 'Mulai pelajaran pertama',
  errorGeneric: 'Pendaftaran gagal. Periksa koneksi internetmu, lalu coba lagi.',
}

export const LESSON = {
  back: 'Kembali ke daftar keahlian',
  notesTitle: 'Penjelasan',
  takeawaysTitle: 'Penerapan',
  prev: 'Keahlian sebelumnya',
  next: 'Keahlian berikutnya',
  sidebarTitle: 'Daftar keahlian',
  notFoundTitle: 'Keahlian tidak ditemukan',
  notFoundBody: 'Pilih teknologi dari daftar keahlian untuk membaca penjelasannya.',
  navLabel: 'Navigasi keahlian',
}

/* ---------------------------------------------------------------- Articles */

export type Block =
  | { type: 'p'; text: string; note?: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[]; note?: string }

export type Article = {
  slug: string
  title: string
  excerpt: string
  date: string
  minutes: number
  tag: ArticleTag
  cover: ImageKey
  blocks: Block[]
}

export type ArticleTag = 'Frontend & Backend' | 'Mobile' | 'UI/UX'
export const ARTICLE_TAGS: ArticleTag[] = ['Frontend & Backend', 'Mobile', 'UI/UX']

const body = (lead: string, h: [string, string, string]): Block[] => [
  { type: 'p', text: lead, note: 'Aku menulis ulang pembuka ini sebelas kali.' },
  { type: 'h2', text: h[0] },
  { type: 'p', text: 'Mulailah dari fungsinya, bukan tampilannya. Setiap keputusan desain yang berani harus punya tujuan: mengarahkan perhatian, memberi karakter pada halaman, atau membuat orang tersenyum. Kalau kamu tak bisa menjelaskan tujuannya, itu hanya hiasan—dan hiasan biasanya paling mudah diabaikan.' },
  { type: 'p', text: 'Ini tes yang selalu kucoba pada setiap rancangan. Tutupi logonya. Apakah halaman ini bisa jadi milik pesaingmu? Kalau iya, berarti kamu belum mendesainnya; kamu baru merangkai elemen.', note: 'Coba di halaman utamamu. Ayo.' },
  { type: 'quote', text: 'Membosankan itu bukan berarti netral. Itu keputusan untuk dilupakan.' },
  { type: 'h2', text: h[1] },
  { type: 'list', items: ['Pilih satu hal yang ingin ditonjolkan; biarkan yang lain tetap tenang.', 'Gunakan latar gelap atau pekat agar warna cerah tampak menyala.', 'Buat teks isi tetap sederhana: kontraslah yang membuatnya menarik.', 'Uji di ponsel terburuk yang kamu punya.'], note: 'Poin ketiga sering dilewatkan.' },
  { type: 'p', text: 'Bukan berarti kita boleh mengabaikan dasar-dasar desain. Kontras tetap penting, area ketuk tetap harus cukup besar, dan tombol pembayaran tetap harus mudah ditemukan. Dasar-dasar itu adalah pijakan, bukan batas tertinggi.' },
  { type: 'h2', text: h[2] },
  { type: 'p', text: 'Pilih satu halaman yang kamu terbitkan tahun ini. Ubah satu hal saja agar lebih berani: jenis huruf judul, satu warna, atau satu gambar. Tunjukkan kepada orang yang belum pernah melihatnya, lalu tanyakan apa yang mereka ingat satu jam kemudian. Itulah tolok ukur barumu.' },
  { type: 'p', text: 'Ulangi lagi minggu depan. Selera itu seperti otot—perlu dilatih berkali-kali.' },
]

export const ARTICLES: Article[] = [
  { slug: 'dashboard-berkat-untuk-sesama', title: 'Dashboard Berkat Untuk Sesama', excerpt: 'Dashboard administrasi untuk menampilkan klien, unit bisnis, kunjungan, statistik, dan aktivitas terbaru.', date: '2026-12-17', minutes: 7, tag: 'Frontend & Backend', cover: 'karyaDashboardKlien', blocks: body('Screenshot menampilkan dashboard administrasi yang menyajikan ringkasan data klien dan unit bisnis, grafik kunjungan, serta aktivitas terbaru dalam satu halaman.', ['Ringkasan data administrasi', 'Statistik dan grafik kunjungan', 'Daftar aktivitas terbaru']) },
  { slug: 'dashboard-admin-elite', title: 'Dashboard Administrasi ELITE', excerpt: 'Panel admin dengan ringkasan proyek, produk, layanan, klien, grafik, dan log aktivitas.', date: '2026-12-17', minutes: 6, tag: 'Frontend & Backend', cover: 'karyaDashboardAdmin', blocks: body('Dashboard ini menampilkan informasi operasional dalam kartu ringkasan dan grafik. Navigasi disusun untuk mengelola klien, produk, proyek, layanan, dan konten.', ['Ringkasan data operasional', 'Grafik statistik', 'Navigasi pengelolaan']) },
  { slug: 'website-elektronik', title: 'Kumpulan Tampilan Website Elektronik', excerpt: 'Rangkaian tampilan antarmuka dan alur produk pada website elektronik.', date: '2026-12-17', minutes: 6, tag: 'UI/UX', cover: 'karyaElektronik', blocks: body('Screenshot memperlihatkan rangkaian halaman dan alur antarmuka pada website elektronik, termasuk halaman utama, informasi produk, dan proses pembelian.', ['Tampilan halaman utama', 'Alur pemesanan', 'Konsistensi antarmuka']) },
  { slug: 'tendra-office', title: 'Tendra Office', excerpt: 'Simulasi ruang kerja digital untuk memantau aktivitas dan pemantauan kelas atau tim.', date: '2026-12-17', minutes: 9, tag: 'Frontend & Backend', cover: 'karyaTendraOffice', blocks: body('Antarmuka ini menampilkan ruang kerja digital dalam bentuk isometrik, daftar aktivitas langsung, status anggota, dan log kegiatan.', ['Visualisasi ruang kerja', 'Monitor aktivitas', 'Log dan status anggota']) },
  { slug: 'aplikasi-tugas-harian', title: 'Aplikasi Tugas Harian', excerpt: 'Tampilan aplikasi mobile untuk mencatat, mencari, dan memantau tugas harian.', date: '2026-12-17', minutes: 5, tag: 'Mobile', cover: 'karyaAplikasiTugas', blocks: body('Aplikasi mobile menampilkan daftar tugas, pencarian, filter status, serta navigasi ringkas untuk memantau pekerjaan harian.', ['Daftar dan pencarian tugas', 'Filter status', 'Navigasi aplikasi mobile']) },
  { slug: 'taskyl', title: 'Taskyl', excerpt: 'Aplikasi pengelola tugas dengan daftar, smart lists, dan tampilan musiman yang interaktif.', date: '2026-12-17', minutes: 8, tag: 'Frontend & Backend', cover: 'karyaTaskyl', blocks: body('Taskyl menampilkan pengelolaan tugas dengan daftar pintar, tab tanggal, status tugas, dan antarmuka dengan latar ilustratif.', ['Daftar tugas', 'Smart lists', 'Pengelompokan berdasarkan tanggal']) },
]

export const ARTICLES_PAGE = {
  kicker: 'Pengalaman saya sebagai programmer.',
  title: 'Karya saya',
  body: 'Kumpulan tampilan dan karya yang menunjukkan proses pengembangan, desain antarmuka, serta penyusunan proyek portfolio.',
  searchLabel: 'Cari karya',
  searchPlaceholder: 'Cari berdasarkan judul atau topik',
  allTags: 'Semua',
  topicsLabel: 'Topik',
  emptyTitle: 'Belum ada catatan tentang itu',
  emptyBody: 'Coba kata lain atau hapus filternya.',
  clear: 'Hapus filter',
  count: (n: number) => `${n} karya`,
  readTime: (m: number) => `${m} menit baca`,
}

export const ARTICLE_PAGE = {
  back: 'Semua artikel',
  like: 'Suka karya ini',
  liked: 'Kamu menyukainya',
  share: 'Salin tautan',
  copied: 'Tautan tersalin',
  related: 'Baca juga',
  progress: 'Progres membaca',
  notFoundTitle: 'Artikel ini tersesat',
  notFoundBody: 'Mungkin namanya sudah diubah. Semua artikel ada di daftar.',
}

/* ------------------------------------------------------------------- About */

export const ABOUT = {
  kicker: 'Tentang saya',
  title: 'Hai, aku Yendra. Aku suka membuat web elegan.',
  intro: 'Aku sudah menjadi programmer selama tiga tahun: PKL di Bandung, perusahaan inixindo, dan sempat menjalani masa singkat yang kurang menyenangkan di sekolah SMK Bagimu Negeriku.',
  story: [
    'Awalnya aku membuat situs yang rapi tetapi mudah dilupakan. Di tengah proses belajar dan mengerjakan proyek, aku menyadari bahwa tampilan yang menarik tidak cukup kalau alurnya membingungkan atau susah digunakan.',
    'Suatu waktu, ilustrasi orang yang sedang memancing membuatku teringat pada cara yang tenang dan sabar untuk menyelesaikan sesuatu. Seperti memancing, membuat website juga perlu menyiapkan alat, membaca situasi, mencoba, lalu menunggu sampai hasilnya tepat. Ilustrasi itu menjadi pengingat bahwa detail kecil boleh membuat suatu karya lebih berkarakter.',
    'Bagiku, web yang baik harus tetap berfungsi dengan jelas sekaligus punya sentuhan yang menyenangkan: kontras cukup, navigasi mudah, tombol mudah ditemukan, dan pengalaman pengguna tetap nyaman.',
  ],
  timelineTitle: 'Ringkas perjalanan saya',
  timeline: [
    { year: 'Awal', text: 'Mulai mempelajari dasar pemrograman dan pengembangan web.' },
    { year: 'PKL', text: 'Menjalani Praktik Kerja Lapangan di Bandung dan belajar bekerja dalam lingkungan pengembangan.' },
    { year: 'Inixindo', text: 'Mengembangkan pengalaman melalui kegiatan dan proyek bersama Inixindo.' },
    { year: 'Sekarang', text: 'Terus mengasah keahlian web development serta membangun portfolio dan proyek baru.' },
  ],
  factsTitle: 'Fakta singkat tentang saya',
  facts: [
    { title: 'Pengalaman belajar', value: '3+', note: '3 tahun Belajar di SMK Bagimu Negeriku dan mempelajari pengembangan web' },
    { title: 'Fokus utama', value: 'Web', note: 'pengembangan tampilan dan aplikasi web' },
    { title: 'Lokasi', value: 'Bandung', note: 'SMK Bagimu Negeriku, Inixindo Bandung' },
  ],
  cta: 'Siapa saya',
  newsletterCta: 'Atau berlangganan buletin',
  ctaBody: 'Aku Yendra senang berbagi pengalaman dan ide melalui portfolio. Aku mengirimkan tips desain, analisis situs, dan cerita menarik tentang dunia web development.',
}

/* -------------------------------------------------------------- Newsletter */

export type Topic = 'tricks' | 'teardowns' | 'course'
export const NEWSLETTER = {
  kicker: 'Catatan Pinggir',
  title: 'Satu email penuh ide, dua minggu sekali',
  body: 'Trik desain yang bisa langsung kamu coba, bedah situs yang kusukai (atau tidak), dan cerita tentang tingkah Barry minggu ini. Sekitar 4.000 desainer membacanya.',
  nameLabel: 'Nama depan',
  nameHint: 'Boleh dikosongkan; ini hanya agar aku bisa menyapamu.',
  emailLabel: 'Alamat email',
  emailPlaceholder: 'kamu@studio.com',
  topicsLabel: 'Apa yang ingin kamu baca?',
  topics: [
    { id: 'tricks' as Topic, label: 'Trik dan tutorial', hint: 'Setiap edisi' },
    { id: 'teardowns' as Topic, label: 'Bedah situs', hint: 'Setiap edisi' },
    { id: 'course' as Topic, label: 'Kabar kursus dan diskon', hint: 'Beberapa kali setahun' },
  ],
  submit: 'Daftarkan saya',
  privacy: 'Tanpa spam, tanpa menjual alamat emailmu, dan bisa berhenti dengan satu klik.',
  errorEmail: 'Masukkan alamat email yang valid, misalnya nama@contoh.com.',
  errorTopics: 'Pilih setidaknya satu topik.',
  errorGeneric: 'Pendaftaran gagal. Coba lagi sebentar.',
  successTitle: 'Kamu sudah terdaftar!',
  successBody: (email: string) => `Periksa ${email} untuk pesan sambutan. Ada harimau di dalamnya.`,
  successAgain: 'Gunakan alamat email lain',
  alreadyTitle: 'Kamu sudah berlangganan di perangkat ini',
  perksTitle: 'Di setiap edisi',
  perks: ['Satu trik lengkap dengan kode', 'Satu bedah situs dengan coretan', 'Satu lelucon garing, dijamin'],
  pastTitle: 'Edisi terbaru',
  past: [
    { no: 88, title: 'Alasan memakai warna kelima', date: '2026-11-06' },
    { no: 87, title: 'Aku mendesain ulang karcis parkir', date: '2026-10-23' },
    { no: 86, title: 'Panah gambar tangan dalam SVG', date: '2026-10-09' },
    { no: 85, title: 'Mengapa bagian hero perlu lelucon', date: '2026-09-25' },
  ],
  inlineTitle: 'Suka yang ini? Edisi berikutnya dikirim lewat email.',
  inlineSubmit: 'Berlangganan',
  aside: 'Edisi 89 berisi tutorial menggambar harimau. Sekadar mengingatkan.',
}

export type SocialPlatform = 'instagram' | 'github' | 'linkedin' | 'youtube' | 'tiktok'

export const SOCIAL_LINKS: { platform: SocialPlatform; name: string; handle: string; url: string }[] = [
  { platform: 'instagram', name: 'Instagram', handle: '@uyenxzrr', url: 'https://www.instagram.com/uyenxzrr/' },
  { platform: 'github', name: 'GitHub', handle: 'yendra164portfolio', url: 'https://github.com/yendra164portfolio' },
  { platform: 'linkedin', name: 'LinkedIn', handle: 'Yendra Kana Kaha', url: 'https://www.linkedin.com/in/yendra-kana-kaha-41a684422/' },
  { platform: 'youtube', name: 'YouTube', handle: '@Yendra-v5p', url: 'https://www.youtube.com/@Yendra-v5p' },
  { platform: 'tiktok', name: 'TikTok', handle: '@buzzercuan930', url: 'https://www.tiktok.com/@buzzercuan930?is_from_webapp=1&sender_device=pc' },
]

/* ------------------------------------------------------------------ Footer */

export const FOOTER = {
  blurb: 'Programmer web yang membangun tampilan dan aplikasi web yang rapi, responsif, serta mudah digunakan.',
  groups: [
    { title: 'Portfolio', links: [{ label: 'Keahlian', to: '/course' }, { label: 'Pengalaman', to: '/experience' }, { label: 'Karya', to: '/articles' }] },
    { title: 'Navigasi', links: [{ label: 'Tentang saya', to: '/about' }, { label: 'Kontak', to: '/newsletter' }, { label: 'Panduan gaya', to: '/styleguide' }] },
  ],
  legal: `© ${2026} Yendra Kana. Semua hak dilindungi.`,
  top: 'Kembali ke atas',
}

export const NOT_FOUND = {
  title: 'Barry memakan halaman ini.',
  body: 'Atau mungkin halaman ini memang tak pernah ada. Apa pun, berikut beberapa halaman yang belum ia makan.',
  home: 'Kembali ke beranda',
  course: 'Lihat kursus',
}

export const MENU = { open: 'Buka menu', close: 'Tutup menu', label: 'Menu utama' }

/* -------------------------------------------------------------- Style guide */

export const STYLEGUIDE = {
  title: 'Panduan gaya',
  body: 'Sistem desain Wild Margins yang ditampilkan menggunakan komponen aslinya. Status hover, fokus, dan tekan dapat diatur dengan data-force.',
  sections: { colour: 'Warna', type: 'Tipografi', spacing: 'Jarak', radii: 'Sudut', shadows: 'Bayangan', motion: 'Animasi', buttons: 'Tombol', badges: 'Lencana dan chip', fields: 'Kolom isian', cards: 'Kartu', course: 'Komponen kursus', articles: 'Artikel', feedback: 'Umpan balik', overlays: 'Lapisan dialog', decor: 'Dekorasi' },
  colours: [
    { group: 'Latar gelap', items: [['malam', '#032a39'], ['malam-2', '#06384b'], ['malam-3', '#0b4a61'], ['gelap-pekat', '#021d28'], ['garis', '#1a5970'], ['garis-tegas', '#2c7591']] },
    { group: 'Warna utama', items: [['kuning', '#f7ef6e'], ['kuning-pekat', '#e9dc35'], ['sian', '#22ecea'], ['sian-pekat', '#12c4c2'], ['putih', '#f4fbfb'], ['ungu', '#a66cf2'], ['hijau-palem', '#4fd65c']] },
    { group: 'Teks dan status', items: [['putih-kertas', '#f4fbfb'], ['redup', '#a6c9d2'], ['samar', '#7fa9b5'], ['ungu-teks', '#c39cff'], ['peringatan', '#ff7a8f'], ['berhasil', '#6ff08a']] },
  ] as { group: string; items: [string, string][] }[],
  type: [
    { name: 'Tampilan XL', cls: 'font-display text-[70px] leading-[0.98] font-extrabold text-yellow', spec: 'Sniglet 800, 70/0.98' },
    { name: 'Tampilan L', cls: 'font-display text-[54px] leading-[1.02] font-extrabold text-yellow', spec: 'Sniglet 800, 54/1.02' },
    { name: 'Judul', cls: 'font-display text-[28px] font-extrabold text-paper', spec: 'Sniglet 800, 28' },
    { name: 'Tulisan tangan', cls: 'font-hand text-[27px] leading-[1.6] text-cyan', spec: 'Gochi Hand, 27/1.6' },
    { name: 'Anotasi', cls: 'font-hand text-[17px] text-paper', spec: 'Gochi Hand, 17' },
    { name: 'Label', cls: 'font-mono text-[15px] font-bold italic text-yellow', spec: 'Space Mono bold italic, 15' },
    { name: 'Teks isi', cls: 'text-[19px] leading-[1.75] text-paper', spec: 'Nunito 400, 19/1.75' },
    { name: 'Teks kecil', cls: 'text-[14.5px] text-muted', spec: 'Nunito 400, 14.5' },
  ],
  sample: 'Situs berani, orang baik',
  spacing: [4, 8, 12, 16, 24, 32, 48, 64, 96, 112],
  radii: [['ekstra kecil', '8px'], ['kontrol', '14px'], ['kartu', '24px'], ['panel', '30px'], ['lingkaran', '999px']] as [string, string][],
  shadows: [['stiker', '6px 6px 0 var(--color-pink)'], ['stiker sian', '6px 6px 0 var(--color-cyan)'], ['tinta', '4px 4px 0 var(--color-night-deep)'], ['terangkat', 'var(--shadow-lift)'], ['sorot', 'var(--shadow-glow)']] as [string, string][],
  motion: [
    { name: 'Ayun', cls: 'animate-sway', spec: '6 detik, berulang' },
    { name: 'Pantul', cls: 'animate-bob', spec: '2,6 detik, berulang' },
    { name: 'Goyang', cls: 'animate-wobble', spec: '3,2 detik, berulang' },
    { name: 'Muncul', cls: 'animate-pop', spec: '0,5 detik, pegas' },
  ],
  easing: [['mereda', 'cubic-bezier(0.22, 1, 0.36, 1)'], ['pegas', 'cubic-bezier(0.34, 1.56, 0.64, 1)'], ['cepat', '140 ms'], ['dasar', '240 ms'], ['lambat', '520 ms']] as [string, string][],
  replay: 'Putar ulang',
  states: ['Normal', 'Arahkan', 'Fokus', 'Ditekan', 'Nonaktif', 'Memuat'],
  openModal: 'Buka dialog',
  modalTitle: 'Dialog stiker',
  modalBody: 'Fokus tetap berada di sini. Tekan Escape untuk menutup dan mengembalikan fokus ke tombol.',
  toast: 'Tampilkan notifikasi',
  toastMessage: 'Tersimpan di catatanmu',
  emptyTitle: 'Belum ada apa-apa',
  emptyBody: 'Seperti inilah tampilan daftar yang masih kosong.',
  fieldError: 'Masukkan alamat email yang valid, misalnya nama@contoh.com.',
}
