/*
  Every string and all seed data for Wild Margins lives here. Change the
  teacher, the course, the articles and the newsletter copy in this file;
  the components only lay it out.
*/
import type { ImageKey } from './lib/images'

export const SITE = {
  name: 'Yendra kana',
  tagline: 'Pelajaran desain berani dari Pip Calloway',
  teacher: 'Pip Calloway',
  teacherFirst: 'Pip',
  email: 'hello@wildmargins.example',
  year: 2026,
}

export type NavKey = 'course' | 'lessons' | 'articles' | 'about' | 'newsletter'
export const NAV: { key: NavKey; label: string; to: string }[] = [
  { key: 'course', label: 'Keahlian', to: '/course' },
  { key: 'lessons', label: 'Pengalaman', to: '/course/lessons/html' },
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
    { quote: 'Saya menghapus gradien abu-abu. Rasanya jadi sepuluh tahun lebih muda.', name: 'Ines Morrow', role: 'Desainer produk' },
    { quote: 'Pip menyuruh saya memasang flamingo di situs bank, dan pihak bank menyukainya.', name: 'Dev Okonkwo', role: 'Pekerja lepas' },
    { quote: 'Modul warna saja sudah menutup biaya kursus dalam satu pertemuan dengan klien.', name: 'Sara Lindqvist', role: 'Pendiri studio' },
  ],
  newsletterTitle: 'Satu email penuh ide setiap dua minggu',
  newsletterBody: 'Satu trik, satu bedah situs, dan satu lelucon garing. Berhenti berlangganan kapan saja—aku nggak akan terlalu sedih.',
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
  faqTitle: 'Pertanyaan yang sering diajukan',
  enrolledNote: 'Kamu sudah terdaftar. Semua pelajaran terbuka.',
  enrolledButton: 'Sudah terdaftar',
  startCta: 'Mulai pelajaran pertama',
  featuredBadge: 'Paling disukai',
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
  prompt: 'Klik bintang yang sesuai dengan pendapatmu.',
  feedback: (name: string, value: number) => {
    if (value === 5) return `Wah, terima kasih banyak sudah memberi ${value} bintang untuk ${name}. Senang sekali kamu suka!`
    if (value === 4) return `Terima kasih banyak, ${name}! Senang kamu memberi 4 bintang.`
    if (value === 3) return `Terima kasih sudah memberi 3 bintang untuk ${name}. Masukanmu berarti!`
    if (value === 2) return `Terima kasih atas 2 bintangnya. ${name} akan terus belajar dan berkembang.`
    return `Terima kasih sudah jujur memberi 1 bintang. ${name} akan menjadikannya semangat untuk terus memperbaiki diri!`
  },
  localOnly: 'Rating hanya tampil di halaman ini dan tidak disimpan atau dihitung secara global.',
}

export const FAQ = [
  { q: 'Apakah saya harus bisa membuat kode?', a: 'Tidak. Semua pelajaran bisa diikuti dengan alat desain apa pun. Potongan kode tersedia jika kamu membutuhkannya, dan semuanya singkat.' },
  { q: 'Berapa lama saya bisa mengakses kursus?', a: 'Selamanya. Kamu cukup membayar sekali dan semua pembaruan berikutnya sudah termasuk.' },
  { q: 'Apakah kursus ini cocok untuk pemula?', a: 'Kursus ini cocok untuk siapa pun yang sudah bisa membuat halaman yang rapi dan ingin membuatnya lebih berkesan.' },
  { q: 'Bagaimana jika saya tidak menyukainya?', a: 'Kirim email dalam 30 hari dan uangmu akan saya kembalikan. Tanpa formulir dan tanpa bujukan.' },
  { q: 'Apakah ada diskon untuk tim?', a: 'Paket Studio mencakup lima orang. Untuk tim yang lebih besar, hubungi saya agar kita bisa mencari solusinya.' },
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

export type ArticleTag = 'Warna' | 'Tipografi' | 'Tata letak' | 'Animasi' | 'Karier'
export const ARTICLE_TAGS: ArticleTag[] = ['Warna', 'Tipografi', 'Tata letak', 'Animasi', 'Karier']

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
  { slug: 'your-palette-is-too-polite', title: 'Paletmu terlalu sopan', excerpt: 'Lima warna, satu latar gelap, dan aturan kontras agar neon tetap mudah diakses.', date: '2026-10-30', minutes: 7, tag: 'Warna', cover: 'coverColour', blocks: body('Kebanyakan palet yang kutinjau seperti sedang minta maaf. Abu-abu di atas abu-abu, biru yang malu-malu, lalu satu warna aksen yang cuma muncul sekali. Mari kita ubah tanpa membuat pemeriksa kontras pusing.', ['Beri setiap warna satu fungsi', 'Membuat palet berani dalam empat langkah', 'Latihan untukmu']) },
  { slug: 'type-with-elbows', title: 'Tipografi yang berani', excerpt: 'Memilih huruf judul yang berkarakter dan huruf isi yang tenang sebagai penyeimbang.', date: '2026-10-16', minutes: 6, tag: 'Tipografi', cover: 'coverType', blocks: body('Huruf judul seharusnya masuk ke ruangan dan membuat semua orang menoleh. Huruf isi boleh lebih tenang dan merapikan suasana. Memadukan keduanya bukan soal aturan, melainkan soal memilih pemeran.', ['Memilih huruf yang menonjol', 'Memadukan huruf dalam empat langkah', 'Latihan untukmu']) },
  { slug: 'break-the-grid-on-purpose', title: 'Langgar kisi dengan sengaja', excerpt: 'Tata letak kolase yang terasa berantakan, tetapi tetap mudah dibaca.', date: '2026-10-02', minutes: 9, tag: 'Tata letak', cover: 'coverGrids', blocks: body('Kamu hanya bisa melanggar kisi yang benar-benar sudah dibuat. Kekacauan yang disengaja di halaman utama ini bertumpu pada dua belas kolom yang sangat teratur—dan itulah sebabnya desainnya berhasil.', ['Kerangka yang membosankan', 'Melanggar kisi dalam empat langkah', 'Latihan untukmu']) },
  { slug: 'motion-with-manners', title: 'Animasi yang tahu batas', excerpt: 'Gerakan kecil yang menyenangkan dan cara mematikannya bagi orang yang membutuhkan tampilan tenang.', date: '2026-09-18', minutes: 5, tag: 'Animasi', cover: 'coverMotion', blocks: body('Pohon palem yang bergoyang pelan terlihat menawan. Tapi kalau pohonnya bergoyang sementara teks meluncur dari tiga arah, kepala bisa pening. Animasi juga harus tahu batas.', ['Gerakkan satu hal dalam satu waktu', 'Animasi yang nyaman dalam empat langkah', 'Latihan untukmu']) },
  { slug: 'selling-the-flamingo', title: 'Meyakinkan klien untuk memakai flamingo', excerpt: 'Cara menawarkan ide unik kepada orang yang berhati-hati, dan satu slide yang selalu berhasil.', date: '2026-09-04', minutes: 8, tag: 'Karier', cover: 'coverCourse', blocks: body('Klien bukan tidak suka ide berani. Mereka tidak suka kejutan. Perbedaan antara flamingo yang ditolak dan yang disetujui biasanya terletak pada urutan presentasinya.', ['Mulai dari tujuannya', 'Presentasi dalam empat langkah', 'Latihan untukmu']) },
  { slug: 'the-colour-of-night', title: 'Warna malam', excerpt: 'Mengapa aku memilih latar biru gelap alih-alih hitam, dan cara menentukan warna dasarmu.', date: '2026-08-21', minutes: 6, tag: 'Warna', cover: 'coverGrids', blocks: body('Hitam pekat membuat warna cerah terasa bergetar dengan cara yang kurang nyaman. Latar gelap dengan sedikit rona memberi warna-warna itu tempat yang lebih hangat. Situs ini dibangun di atas warna seperti itu.', ['Mengapa bukan hitam?', 'Memilih warna dasar dalam empat langkah', 'Latihan untukmu']) },
]

export const ARTICLES_PAGE = {
  kicker: 'Pengalaman saya sebagai programmer.',
  title: 'Karya saya',
  body: 'Bacaan tentang warna, tipografi, tata letak, animasi, dan kehidupan sebagai desainer yang berani menyuarakan ide.',
  searchLabel: 'Cari artikel',
  searchPlaceholder: 'Cari berdasarkan judul atau topik',
  allTags: 'Semua',
  topicsLabel: 'Topik',
  emptyTitle: 'Belum ada catatan tentang itu',
  emptyBody: 'Coba kata lain atau hapus filternya.',
  clear: 'Hapus filter',
  count: (n: number) => `${n} artikel`,
  readTime: (m: number) => `${m} menit baca`,
}

export const ARTICLE_PAGE = {
  back: 'Semua artikel',
  like: 'Suka artikel ini',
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
  title: 'Hai, aku Pip. Aku membuat situs yang berani.',
  intro: 'Aku sudah menjadi desainer selama empat belas tahun: bekerja di agensi, perusahaan rintisan, dan sempat menjalani masa singkat yang kurang menyenangkan di bank. Sekarang aku mengajar, menggambar harimau, dan membantu tim menemukan karakter paling berani dari merek mereka.',
  story: [
    'Awalnya aku membuat situs rapi yang mudah dilupakan, sama seperti orang lain. Hasil pengujiannya baik, tetapi tak ada yang mengingatnya. Suatu malam, aku memasang gambar harimau merah muda di halaman harga milik klien sebagai lelucon. Aku lupa menghapusnya, dan konversi naik 30 persen.',
    'Harimau itu menjadi Barry, dan Barry menjadi sebuah filosofi: web boleh menyenangkan selama tetap berfungsi. Kontras harus memadai, tombol harus besar, halaman pembayaran harus mudah ditemukan—dan tentu saja, boleh ada flamingo.',
    'Wild Margins adalah tempatku merangkum semua yang kupelajari. Kursus ini menyajikannya secara terstruktur; artikel dan buletin emailnya seperti buku catatan yang lebih berantakan.',
  ],
  timelineTitle: 'Ringkasnya',
  timeline: [
    { year: '2012', text: 'Pekerjaan pertama di agensi yang hanya punya warna abu-abu.' },
    { year: '2016', text: 'Menjadi pekerja lepas. Membeli banyak stabilo.' },
    { year: '2019', text: 'Barry si harimau muncul di halaman harga.' },
    { year: '2022', text: 'Angkatan pertama kursus dimulai dengan 40 peserta pemberani.' },
    { year: '2026', text: 'Lebih dari 4.000 peserta, dan masih alergi pada warna krem.' },
  ],
  factsTitle: 'Fakta yang tak ditanyakan',
  facts: [
    { title: 'Tanaman di meja', value: '17', note: 'dua di antaranya plastik, jangan bilang-bilang' },
    { title: 'Stabilo yang dimiliki', value: '212', note: 'kebanyakan merah muda' },
    { title: 'Gradien abu-abu yang dibuat', value: '0', note: 'sejak 2019' },
  ],
  cta: 'Sapa saya',
  newsletterCta: 'Atau berlangganan buletin',
  ctaBody: 'Lokakarya, sesi berbagi, dan sesekali klien pemberani. Pada akhirnya, semua pesan akan kubalas.',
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

/* ------------------------------------------------------------------ Footer */

export const FOOTER = {
  blurb: 'Pelajaran desain berani, artikel, dan buletin email dari Pip Calloway. Dibuat dengan terlalu banyak stabilo.',
  groups: [
    { title: 'Belajar', links: [{ label: 'Kursus', to: '/course' }, { label: 'Pelajaran gratis', to: '/course/lessons/the-beige-trap' }, { label: 'Artikel', to: '/articles' }] },
    { title: 'Pip', links: [{ label: 'Tentang saya', to: '/about' }, { label: 'Buletin email', to: '/newsletter' }, { label: 'Panduan gaya', to: '/styleguide' }] },
  ],
  legal: `© ${2026} Wild Margins. Barry si harimau anak baik.`,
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
