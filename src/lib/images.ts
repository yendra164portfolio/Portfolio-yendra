/*
  Every image on the site goes through this map. The files in
  public/images/ are generated placeholders: replace them with your own
  photography and illustration (same file names), or point a key at a new URL.
  The cut-outs (palms, tiger, flamingo) are transparent WebP.
*/
const PUBLIC_BASE = import.meta.env.BASE_URL

export const IMAGES = {
  portrait: `${PUBLIC_BASE}images/portrait.webp`,
  jefri: `${PUBLIC_BASE}images/jefri.webp`,
  palms: `${PUBLIC_BASE}images/palms.webp`,
  // tiger: '/images/tiger.webp',
  flamingo: `${PUBLIC_BASE}images/flamingo.webp`,
  coverCourse: `${PUBLIC_BASE}images/cover-course.webp`,
  coverGrids: `${PUBLIC_BASE}images/cover-grids.webp`,
  coverColour: `${PUBLIC_BASE}images/cover-colour.webp`,
  coverType: `${PUBLIC_BASE}images/cover-type.webp`,
  coverMotion: `${PUBLIC_BASE}images/cover-motion.webp`,
  karyaDashboardKlien: `${PUBLIC_BASE}images/karya-dashboard-klien.png`,
  karyaDashboardAdmin: `${PUBLIC_BASE}images/karya-dashboard-admin.png`,
  karyaElektronik: `${PUBLIC_BASE}images/karya-elektronik.png`,
  karyaTendraOffice: `${PUBLIC_BASE}images/karya-tendra-office.png`,
  karyaAplikasiTugas: `${PUBLIC_BASE}images/karya-aplikasi-tugas.png`,
  karyaTaskyl: `${PUBLIC_BASE}images/karya-taskyl.png`,
} as const

export type ImageKey = keyof typeof IMAGES
