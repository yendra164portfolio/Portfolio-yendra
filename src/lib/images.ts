/*
  Every image on the site goes through this map. The files in
  public/images/ are generated placeholders: replace them with your own
  photography and illustration (same file names), or point a key at a new URL.
  The cut-outs (palms, tiger, flamingo) are transparent WebP.
*/
export const IMAGES = {
  portrait: '/images/portrait.webp',
  jefri: '/images/jefri.webp',
  palms: '/images/palms.webp',
  // tiger: '/images/tiger.webp',
  flamingo: '/images/flamingo.webp',
  coverCourse: '/images/cover-course.webp',
  coverGrids: '/images/cover-grids.webp',
  coverColour: '/images/cover-colour.webp',
  coverType: '/images/cover-type.webp',
  coverMotion: '/images/cover-motion.webp',
  karyaDashboardKlien: '/images/karya-dashboard-klien.png',
  karyaDashboardAdmin: '/images/karya-dashboard-admin.png',
  karyaElektronik: '/images/karya-elektronik.png',
  karyaTendraOffice: '/images/karya-tendra-office.png',
  karyaAplikasiTugas: '/images/karya-aplikasi-tugas.png',
  karyaTaskyl: '/images/karya-taskyl.png',
} as const

export type ImageKey = keyof typeof IMAGES
