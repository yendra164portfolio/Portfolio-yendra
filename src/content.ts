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
  { key: 'course', label: 'Kursus Desain Anti-Membosankan', to: '/course' },
  { key: 'lessons', label: 'Pelajaran gratis', to: '/course/lessons/the-beige-trap' },
  { key: 'articles', label: 'Artikel', to: '/articles' },
  { key: 'about', label: 'Tentang saya', to: '/about' },
  { key: 'newsletter', label: 'Buletin email', to: '/newsletter' },
]

export const HERO = {
  title: ['Saya alergi pada', 'situs membosankan.'],
  body: 'Saya mengajari orang membuat situs yang berani. Situs ini adalah rencana belajar dengan volume yang dinaikkan.',
  ctaPrimary: 'Lihat kursus',
  ctaSecondary: 'Tonton pelajaran gratis',
  notes: {
    me: 'Nah, itu aku!',
    shirt: 'Aku ganteng, nggak?',
  },
}

export const STRIP = ['Warna yang berani', 'Tipografi berkarakter', 'Tata letak yang melawan kisi', 'Animasi yang tahu batas', 'Ilustrasi untuk semua', 'Luncurkan saja']

export const HOME = {
  courseKicker: 'Kursus unggulan',
  courseTitle: 'Kursus Desain Anti-Membosankan',
  courseBody: 'Dua puluh pelajaran untuk membuat web kembali unik tanpa mengorbankan kenyamanan. Proyek nyata, kritik jujur, dan banyak warna.',
  courseCta: 'Lihat kurikulum',
  freeNote: 'Tiga pelajaran gratis. Tanpa kartu dan tanpa jebakan.',
  stats: [
    { value: '20', label: 'pelajaran video' },
    { value: '6 jam', label: 'video, tanpa basa-basi' },
    { value: '4.180', label: 'peserta dan terus bertambah' },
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

const notes = (topic: string) => [
  `Di pelajaran ini kita akan melihat ${topic} dengan sudut pandang baru. Aku akan menunjukkan tiga situs nyata, membedah masing-masing, lalu membangun ulang salah satunya secara langsung agar kamu bisa melihat proses pengambilan keputusannya.`,
  'Jeda video setiap kali aku mengajukan pertanyaan. Tulis jawabanmu di pinggir catatan sebelum aku memberi jawabanku: tujuannya melatih seleramu sendiri, bukan meniruku.',
  'Latihan di akhir memakan waktu sekitar dua puluh menit. Unggah ke galeri peserta jika ingin mendapat masukan; setiap Jumat aku membaca semuanya.',
]

export const MODULES: Module[] = [
  {
    id: 'm1',
    title: 'Melepas kebiasaan membosankan',
    blurb: 'Mengapa begitu banyak situs web terlihat sama, dan cara menyadarinya.',
    lessons: [
      { slug: 'the-beige-trap', title: 'Jebakan warna krem', minutes: 14, free: true, summary: 'Bagaimana pilihan desain yang “aman” menumpuk hingga menghasilkan situs yang tak diingat siapa pun.', notes: notes('pilihan bawaan yang aman dan membuat situs mudah dilupakan'), takeaways: ['Kenali lima pilihan bawaan di setiap templat', 'Ganti satu pilihan bawaan dengan keputusan yang disengaja', 'Catat hal membosankan selama seminggu'] },
      { slug: 'taste-is-a-muscle', title: 'Selera bisa dilatih', minutes: 18, free: true, summary: 'Kebiasaan sepuluh menit sehari untuk membangun referensi visual.', notes: notes('cara melatih selera, bukan sekadar memilikinya sejak lahir'), takeaways: ['Buat kumpulan referensi selain dari Dribbble', 'Jelaskan sebuah desain dalam tiga kata', 'Tiru strukturnya, bukan tampilannya'] },
      { slug: 'permission-slip', title: 'Izin untuk berani', minutes: 11, summary: 'Menawarkan ide berani kepada klien atau atasan yang ragu-ragu.', notes: notes('menawarkan ide unik kepada orang yang berhati-hati'), takeaways: ['Mulai dari tujuan, bukan flamingo', 'Tunjukkan dua opsi, satu yang aman', 'Sebutkan risikonya sebelum mereka bertanya'] },
      { slug: 'reference-hunting', title: 'Berburu referensi', minutes: 16, summary: 'Mencari ide di luar situs web desain.', notes: notes('mencari referensi dari kemasan, poster, dan mainan'), takeaways: ['Kunjungi satu sumber non-desain setiap hari', 'Foto papan petunjuk', 'Kelompokkan referensi berdasarkan suasana'] },
    ],
  },
  {
    id: 'm2',
    title: 'Warna yang berani',
    blurb: 'Palet warna ekspresif yang tetap lolos pemeriksaan kontras.',
    lessons: [
      { slug: 'one-colour-too-many', title: 'Kelebihan satu warna', minutes: 19, free: true, summary: 'Membangun palet lima warna dengan latar gelap.', notes: notes('palet dengan satu warna lebih banyak dari biasanya'), takeaways: ['Pilih warna dasar lebih dulu', 'Beri setiap warna satu fungsi', 'Uji di ponsel saat terkena matahari'] },
      { slug: 'contrast-without-crying', title: 'Kontras tanpa pusing', minutes: 15, summary: 'Memenuhi standar AA tanpa menghilangkan warna neon.', notes: notes('kontras yang mudah diakses dengan warna cerah'), takeaways: ['Gunakan warna cerah untuk bidang, warna lebih gelap untuk teks', 'Periksa setiap pasangan warna teks', 'Ukuran huruf besar memberi lebih banyak keleluasaan'] },
      { slug: 'gradients-done-right', title: 'Gradien yang tepat', minutes: 13, summary: 'Kapan gradien memberi kedalaman dan kapan justru terlihat keruh.', notes: notes('gradien yang tidak berubah menjadi abu-abu di tengah'), takeaways: ['Lakukan interpolasi di OKLCH', 'Jaga jarak rona antar titik warna', 'Tambahkan tekstur, bukan blur'] },
      { slug: 'colour-in-code', title: 'Warna dalam kode', minutes: 17, summary: 'Mengubah palet menjadi token desain yang tetap berguna setelah desain ulang.', notes: notes('menamai token warna berdasarkan fungsinya'), takeaways: ['Beri nama berdasarkan fungsi, bukan rona', 'Simpan token dalam satu berkas', 'Catat warna yang aman untuk teks'] },
    ],
  },
  {
    id: 'm3',
    title: 'Tipografi berkarakter',
    blurb: 'Huruf judul yang ekspresif, huruf isi yang tetap nyaman dibaca.',
    lessons: [
      { slug: 'pairing-a-loudmouth', title: 'Memadukan huruf berani', minutes: 16, summary: 'Memadukan huruf judul yang liar dengan huruf isi yang tenang.', notes: notes('memadukan jenis huruf dengan satu pilihan yang ekspresif'), takeaways: ['Satu jenis huruf berseru, satu lagi berbicara', 'Cocokkan tinggi huruf, bukan suasananya', 'Batasi hingga tiga gaya'] },
      { slug: 'handwriting-on-the-web', title: 'Tulisan tangan di web', minutes: 12, summary: 'Menggunakan huruf sambung dan tulisan tangan untuk catatan tanpa mengorbankan keterbacaan.', notes: notes('huruf tulisan tangan untuk anotasi'), takeaways: ['Gunakan huruf tulisan tangan untuk catatan singkat', 'Jangan gunakan untuk paragraf', 'Gambar panahnya sendiri'] },
      { slug: 'big-type-small-screens', title: 'Huruf besar, layar kecil', minutes: 14, summary: 'Judul besar yang tetap nyaman dibaca di ponsel.', notes: notes('huruf judul yang ukurannya menyesuaikan layar'), takeaways: ['Gunakan clamp, bukan breakpoint', 'Bagi baris berdasarkan makna', 'Uji pada lebar 320 px'] },
      { slug: 'type-as-image', title: 'Huruf sebagai gambar', minutes: 18, summary: 'Membuat huruf dekoratif, garis tepi, dan stiker dengan CSS.', notes: notes('memperlakukan kata sebagai ilustrasi'), takeaways: ['Gunakan text stroke dengan paint order', 'Bayangan tegas lebih baik daripada blur', 'Pertahankan teks asli agar terbaca pembaca layar'] },
    ],
  },
  {
    id: 'm4',
    title: 'Tata letak yang melawan kisi',
    blurb: 'Kolase, tumpang tindih, dan seni membuat kekacauan yang disengaja.',
    lessons: [
      { slug: 'grid-then-break-it', title: 'Bangun kisi, lalu langgar', minutes: 21, summary: 'Menggunakan kisi dua belas kolom sebagai pola yang bisa kamu dobrak.', notes: notes('sengaja melanggar kisi'), takeaways: ['Langgar satu aturan di setiap bagian', 'Tumpang tindihkan elemen dengan tujuan', 'Pastikan urutan baca tetap masuk akal'] },
      { slug: 'collage-hero', title: 'Hero bergaya kolase', minutes: 24, summary: 'Membangun ulang halaman utama ini, lapis demi lapis.', notes: notes('membuat hero kolase dengan potongan gambar dan coretan'), takeaways: ['Susun lapisan dari belakang ke depan', 'Buat tepi sobekan dengan clip-path', 'Anotasi membuat desain terasa hidup'] },
      { slug: 'scrolling-surprises', title: 'Kejutan saat menggulir', minutes: 15, summary: 'Hadiah kecil bagi orang yang terus menggulir halaman.', notes: notes('memberi kejutan di bagian bawah halaman'), takeaways: ['Beri apresiasi pada orang yang menggulir', 'Jangan paksa mereka', 'Cukup satu kejutan per layar'] },
      { slug: 'mobile-mess', title: 'Kekacauan di ponsel', minutes: 17, summary: 'Menjaga tata letak tetap seru di layar selebar 390 px.', notes: notes('tata letak kolase di ponsel'), takeaways: ['Susun kolase secara vertikal', 'Hilangkan elemen tambahan', 'Utamakan area yang mudah diketuk'] },
    ],
  },
  {
    id: 'm5',
    title: 'Animasi dan peluncuran',
    blurb: 'Animasi yang tahu batas, lalu cara menerbitkannya.',
    lessons: [
      { slug: 'motion-with-manners', title: 'Animasi yang tahu batas', minutes: 16, summary: 'Gerakan, ayunan, dan coretan yang menghormati preferensi minim gerakan.', notes: notes('animasi yang tidak mengganggu'), takeaways: ['Animasikan satu hal dalam satu waktu', 'Hormati preferensi minim gerakan', 'Selalu gunakan gerakan yang melambat di akhir'] },
      { slug: 'illustration-for-everyone', title: 'Ilustrasi untuk semua', minutes: 22, summary: 'Membuat hewan low-poly, potongan gambar, dan coretan tanpa harus pandai menggambar.', notes: notes('membuat ilustrasi tanpa menjadi ilustrator'), takeaways: ['Pesan satu ilustrasi utama', 'Gambar sendiri sisanya', 'Jaga ketebalan garis tetap konsisten'] },
      { slug: 'performance-of-loud', title: 'Performa desain berani', minutes: 13, summary: 'Gambar besar, ukuran berkas kecil.', notes: notes('menjaga situs ekspresif tetap cepat'), takeaways: ['Gunakan WebP untuk semua gambar', 'Muat gambar bawah halaman secara bertahap', 'Maksimal tiga jenis huruf'] },
      { slug: 'ship-it-anyway', title: 'Luncurkan saja', minutes: 10, summary: 'Proyek akhir dan cara meluncurkannya dengan percaya diri.', notes: notes('meluncurkan proyek akhirmu'), takeaways: ['Selesai lebih baik daripada sempurna', 'Tulis pengumuman peluncuran lebih dulu', 'Minta satu masukan'] },
    ],
  },
]

export const ALL_LESSONS = MODULES.flatMap((m) => m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title })))
export const COURSE_MINUTES = ALL_LESSONS.reduce((s, l) => s + l.minutes, 0)

export const COURSE = {
  kicker: 'Dua puluh pelajaran, tanpa warna krem',
  title: 'Kursus Desain Anti-Membosankan',
  body: 'Kursus video untuk desainer dan pengembang yang bosan membuat tiga tata letak yang itu-itu saja. Lima modul, satu proyek akhir, dan banyak warna.',
  ctaPrimary: 'Daftar sekarang',
  ctaSecondary: 'Coba pelajaran gratis',
  curriculumTitle: 'Kurikulum',
  curriculumBody: 'Pelajaran gratis terbuka untuk semua. Pelajaran lainnya akan terbuka setelah kamu mendaftar. Tandai pelajaran yang sudah selesai; progresmu tersimpan di perangkat ini.',
  progressLabel: 'Progresmu',
  expandAll: 'Buka semua',
  collapseAll: 'Tutup semua',
  freeBadge: 'Gratis',
  lockedLabel: 'Terkunci',
  doneLabel: 'Selesai',
  pricingTitle: 'Pilih paketmu',
  faqTitle: 'Pertanyaan yang sering diajukan',
  enrolledNote: 'Kamu sudah terdaftar. Semua pelajaran terbuka.',
  enrolledButton: 'Sudah terdaftar',
  startCta: 'Mulai pelajaran pertama',
  featuredBadge: 'Paling disukai',
  facts: (lessons: number, modules: number, minutes: number) => [`${lessons} pelajaran`, `${modules} modul`, `${Math.floor(minutes / 60)} jam ${minutes % 60} menit video`, '4.180 peserta'],
  moduleMeta: (blurb: string, lessons: number, minutes: number, done: number) => `${blurb} ${lessons} pelajaran, ${minutes} menit${done ? `, ${done} selesai` : ''}.`,
  enrolPlan: (plan: string) => `Daftar sekarang: ${plan}`,
}

export type Plan = { id: 'solo' | 'studio'; name: string; price: number; note: string; features: string[]; featured?: boolean }
export const PLANS: Plan[] = [
  { id: 'solo', name: 'Mandiri', price: 149, note: 'Bayar sekali, akses selamanya', features: ['Semua 20 pelajaran video', 'Berkas proyek yang bisa diunduh', 'Akses ke galeri peserta', 'Pembaruan selamanya'] },
  { id: 'studio', name: 'Studio', price: 349, note: 'Bayar sekali, termasuk sesi ulasan', featured: true, features: ['Semua yang ada di paket Mandiri', 'Dua sesi ulasan langsung bersama Pip', 'Ulasan proyek akhir dalam bentuk video', 'Lisensi tim hingga 5 orang'] },
]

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
  back: 'Kurikulum',
  play: 'Putar pelajaran',
  pause: 'Jeda pelajaran',
  loading: 'Memuat video',
  notesTitle: 'Catatan pelajaran',
  takeawaysTitle: 'Hal penting',
  markDone: 'Tandai selesai',
  markUndone: 'Batalkan tanda selesai',
  prev: 'Sebelumnya',
  next: 'Berikutnya',
  lockedTitle: 'Pelajaran ini terkunci',
  lockedBody: 'Daftar untuk membuka semua dua puluh pelajaran, berkas proyek, dan galeri peserta.',
  lockedCta: 'Daftar untuk membuka',
  sidebarTitle: 'Dalam kursus ini',
  notFoundTitle: 'Pelajaran tidak ditemukan',
  notFoundBody: 'Mungkin namanya sudah diubah. Semua pelajaran ada di kurikulum.',
  videoNote: 'Pemutar demo: ganti dengan layanan video pilihanmu di data pelajaran.',
  seek: 'Atur posisi',
  time: (t: string, total: string) => `${t} dari ${total}`,
  navLabel: 'Navigasi pelajaran',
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
  kicker: 'Catatan dari pinggir halaman',
  title: 'Artikel',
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
