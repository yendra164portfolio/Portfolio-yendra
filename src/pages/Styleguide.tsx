import { ArrowRight, Heart, Play } from 'lucide-react'
import { useState, type ReactNode } from 'react'

import { AccordionItem } from '../components/Accordion'
import { Annotation } from '../components/Annotation'
import { ArticleCard } from '../components/ArticleCard'
import { Badge } from '../components/Badge'
import { Button, type ButtonVariant, type Force } from '../components/Button'
import { Card } from '../components/Card'
import { Chip } from '../components/Chip'
import { Container } from '../components/Container'
import { EmptyState } from '../components/EmptyState'
import { Checkbox, TextField } from '../components/Field'
import { LessonRow } from '../components/LessonRow'
import { Logo } from '../components/Logo'
import { Marquee } from '../components/Marquee'
import { Modal } from '../components/Modal'
import { NavIcon } from '../components/NavIcon'
import { ProgressBar } from '../components/ProgressBar'
import { Arrow, Squiggle } from '../components/Scribble'
import { SectionHeading } from '../components/SectionHeading'
import { ArticleCardSkeleton, Skeleton } from '../components/Skeleton'
import { ToastView, useToast } from '../components/Toast'
import { TornPortrait } from '../components/TornPortrait'
import { ALL_LESSONS, ARTICLES, NAV, STRIP, STYLEGUIDE as SG } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`sg-${id}`} className="border-t border-line pt-12">
      <h2 id={`sg-${id}`} className="font-display text-[34px] font-extrabold text-yellow">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

const Label = ({ children }: { children: ReactNode }) => <p className="mb-2 font-mono text-[12.5px] font-bold text-muted">{children}</p>

const FORCES: (Force | 'default' | 'disabled' | 'loading')[] = ['default', 'hover', 'focus', 'pressed', 'disabled', 'loading']
const VARIANT_LABELS: Record<ButtonVariant, string> = {
  primary: 'Utama',
  cyan: 'Sian',
  outline: 'Garis tepi',
  ghost: 'Tanpa latar',
  danger: 'Bahaya',
}

export function Styleguide() {
  useDocumentTitle(SG.title)
  const toast = useToast()
  const [modal, setModal] = useState(false)
  const [replay, setReplay] = useState(0)
  const [open, setOpen] = useState(true)
  const [chip, setChip] = useState(true)
  const variants: ButtonVariant[] = ['primary', 'cyan', 'outline', 'ghost', 'danger']

  return (
    <Container className="pt-14">
      <SectionHeading as="h1" size="lg" title={SG.title} body={SG.body} />
      <div className="mt-14 flex flex-col gap-16">
        <Section id="colour" title={SG.sections.colour}>
          <div className="flex flex-col gap-8">
            {SG.colours.map((g) => (
              <div key={g.group}>
                <Label>{g.group}</Label>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
                  {g.items.map(([name, hex]) => (
                    <li key={name} className="overflow-hidden rounded-[16px] border-2 border-line">
                      <div className="h-20" style={{ background: hex }} />
                      <div className="bg-night-2 px-3 py-2">
                        <p className="font-mono text-[13px] font-bold text-paper">{name}</p>
                        <p className="font-mono text-[12.5px] text-muted">{hex}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="type" title={SG.sections.type}>
          <ul className="flex flex-col gap-6">
            {SG.type.map((t) => (
              <li key={t.name} className="grid gap-2 md:grid-cols-[200px_1fr] md:items-baseline">
                <div>
                  <p className="font-mono text-[13px] font-bold text-paper">{t.name}</p>
                  <p className="font-mono text-[12.5px] text-muted">{t.spec}</p>
                </div>
                <p className={`${t.cls} min-w-0 break-words`}>{SG.sample}</p>
              </li>
            ))}
          </ul>
        </Section>

        <div className="grid gap-16 lg:grid-cols-3">
          <Section id="spacing" title={SG.sections.spacing}>
            <ul className="flex flex-col gap-2">
              {SG.spacing.map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[13px] text-muted">{s}px</span>
                  <span className="h-4 rounded-[4px] bg-cyan" style={{ width: s }} />
                </li>
              ))}
            </ul>
          </Section>
          <Section id="radii" title={SG.sections.radii}>
            <ul className="grid grid-cols-3 gap-4">
              {SG.radii.map(([n, r]) => (
                <li key={n} className="flex flex-col items-center gap-2">
                  <span className={`size-16 border-2 border-yellow bg-night-2 ${n === 'round' ? 'round' : ''}`} style={{ borderRadius: r }} />
                  <span className="font-mono text-[12.5px] text-muted">
                    {n} {r}
                  </span>
                </li>
              ))}
            </ul>
          </Section>
          <Section id="shadows" title={SG.sections.shadows}>
            <ul className="grid grid-cols-2 gap-6">
              {SG.shadows.map(([n, v]) => (
                <li key={n} className="flex flex-col gap-3">
                  <span className="h-16 rounded-[16px] border-2 border-line-strong bg-night-2" style={{ boxShadow: v }} />
                  <span className="font-mono text-[12.5px] text-muted">{n}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Section id="motion" title={SG.sections.motion}>
          <Button variant="outline" size="sm" onClick={() => setReplay((r) => r + 1)}>
            {SG.replay}
          </Button>
          <ul key={replay} className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {SG.motion.map((m) => (
              <li key={m.name} className="flex flex-col items-center gap-3 rounded-[16px] border-2 border-line p-5">
                <span className={`block size-14 origin-bottom rounded-[14px] bg-pink ${m.cls}`} />
                <span className="font-mono text-[13px] font-bold text-paper">{m.name}</span>
                <span className="text-center font-mono text-[12px] text-muted">{m.spec}</span>
              </li>
            ))}
            <li className="col-span-2 flex flex-col items-center gap-3 rounded-[16px] border-2 border-line p-5 sm:col-span-4">
              <TornPortrait alt="" className="w-40" />
              <span className="font-mono text-[13px] font-bold text-paper">Gambar (lingkaran coretan), 1,6 detik</span>
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            {SG.easing.map(([n, v]) => (
              <li key={n}>
                <Badge tone="line" className="text-paper">
                  {n}: {v}
                </Badge>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="buttons" title={SG.sections.buttons}>
          <div className="flex flex-col gap-8">
            {variants.map((v) => (
              <div key={v}>
                <Label>{VARIANT_LABELS[v]}</Label>
                <div className="flex flex-wrap items-center gap-5">
                  {FORCES.map((f, i) => (
                    <div key={f} className="flex flex-col items-start gap-2">
                      <Button variant={v} force={['hover', 'focus', 'pressed'].includes(f) ? (f as Force) : undefined} disabled={f === 'disabled'} loading={f === 'loading'} tabIndex={-1}>
                        {SG.states[i]}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div>
              <Label>Ukuran dan ikon</Label>
              <div className="flex flex-wrap items-center gap-5">
                <Button size="sm" icon={<Play className="size-4" aria-hidden />}>
                  Kecil
                </Button>
                <Button size="md" iconRight={<ArrowRight className="size-5" aria-hidden />}>
                  Sedang
                </Button>
                <Button size="lg" variant="cyan" icon={<Heart className="size-5" aria-hidden />}>
                  Besar
                </Button>
              </div>
            </div>
          </div>
        </Section>

        <Section id="badges" title={SG.sections.badges}>
          <div className="flex flex-wrap gap-3">
            {(['yellow', 'cyan', 'pink', 'violet', 'line'] as const).map((t) => (
              <Badge key={t} tone={t}>
                {t === 'pink' ? 'Putih' : t === 'yellow' ? 'Kuning' : t === 'cyan' ? 'Sian' : t === 'violet' ? 'Ungu' : 'Garis'}
              </Badge>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Chip selected={chip} onClick={() => setChip(!chip)}>
              Dipilih
            </Chip>
            <Chip tabIndex={-1}>Normal</Chip>
            <Chip tabIndex={-1} force="hover">
              Arahkan
            </Chip>
            <Chip tabIndex={-1} force="focus">
              Fokus
            </Chip>
            <Chip tabIndex={-1} force="pressed">
              Ditekan
            </Chip>
            <Chip disabled>Nonaktif</Chip>
          </div>
        </Section>

        <Section id="fields" title={SG.sections.fields}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <TextField label="Normal" placeholder="kamu@studio.com" />
            <TextField label="Arahkan" placeholder="kamu@studio.com" force="hover" tabIndex={-1} />
            <TextField label="Fokus" placeholder="kamu@studio.com" force="focus" tabIndex={-1} />
            <TextField label="Dengan petunjuk" hint="Opsional, supaya aku bisa menyapamu dengan benar." defaultValue="Pip" />
            <TextField label="Kesalahan" defaultValue="pip@" error={SG.fieldError} />
            <TextField label="Nonaktif" disabled defaultValue="Tidak dapat diubah" />
          </div>
          <div className="mt-6 grid gap-2 md:grid-cols-3">
            <Checkbox label="Tidak dicentang" hint="Baris petunjuk" />
            <Checkbox label="Dicentang" defaultChecked />
            <Checkbox label="Fokus" force="focus" tabIndex={-1} />
            <Checkbox label="Arahkan" force="hover" tabIndex={-1} />
            <Checkbox label="Nonaktif" disabled />
          </div>
        </Section>

        <Section id="cards" title={SG.sections.cards}>
          <div className="grid gap-10 md:grid-cols-3">
            {(['night', 'yellow', 'cyan'] as const).map((t, i) => (
              <Card key={t} tone={t} tilt={[-1.5, 1, -0.5][i]}>
                <p className="font-display text-[24px] font-extrabold">{t === 'night' ? 'Gelap' : t === 'yellow' ? 'Kuning' : 'Sian'}</p>
                <p className="mt-2 font-hand text-[20px]">Kartu stiker dengan bayangan tegas.</p>
              </Card>
            ))}
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <AccordionItem title="Akordeon, terbuka" meta="Dengan baris keterangan" open={open} onToggle={() => setOpen(!open)}>
              <p className="text-muted">Isi panel.</p>
            </AccordionItem>
            <AccordionItem title="Akordeon, tertutup" open={false} onToggle={() => setOpen(!open)}>
              <p className="text-muted">Isi panel.</p>
            </AccordionItem>
          </div>
        </Section>

        <Section id="course" title={SG.sections.course}>
          <div className="grid gap-10 lg:grid-cols-2">
            <ul className="flex flex-col gap-1 rounded-[var(--radius-card)] border-2 border-line bg-night-2/70 p-2">
              <li>
                <LessonRow lesson={ALL_LESSONS[0]} index={1} locked={false} done={false} />
              </li>
              <li>
                <LessonRow lesson={ALL_LESSONS[1]} index={2} locked={false} done />
              </li>
              <li>
                <LessonRow lesson={ALL_LESSONS[2]} index={3} locked done={false} current />
              </li>
              <li>
                <LessonRow lesson={ALL_LESSONS[3]} index={4} locked done={false} />
              </li>
            </ul>
            <div className="flex flex-col gap-6">
              <ProgressBar value={0} max={20} label="Kosong" />
              <ProgressBar value={7} max={20} label="Sedang berlangsung" />
              <ProgressBar value={20} max={20} label="Selesai" />
            </div>
          </div>
        </Section>

        <Section id="articles" title={SG.sections.articles}>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <ArticleCard article={ARTICLES[0]} tilt={-1} />
            <ArticleCardSkeleton />
            <div className="flex flex-col gap-3">
              <Label>Garis kerangka</Label>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>
        </Section>

        <Section id="feedback" title={SG.sections.feedback}>
          <div className="grid gap-10 lg:grid-cols-2">
            <EmptyState title={SG.emptyTitle} body={SG.emptyBody} action={<Button variant="outline">Hapus filter</Button>} />
            <div className="flex flex-col items-start gap-6">
              <ToastView message={SG.toastMessage} />
              <Button variant="cyan" onClick={() => toast(SG.toastMessage)}>
                {SG.toast}
              </Button>
              <p role="alert" className="text-[15px] font-semibold text-danger">
                Permintaan gagal. Periksa koneksi internetmu, lalu coba lagi.
              </p>
            </div>
          </div>
        </Section>

        <Section id="overlays" title={SG.sections.overlays}>
          <Button onClick={() => setModal(true)}>{SG.openModal}</Button>
          <Modal open={modal} onClose={() => setModal(false)} title={SG.modalTitle}>
            <p className="font-hand text-[21px] text-cyan">{SG.modalBody}</p>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setModal(false)}>
                Batal
              </Button>
              <Button onClick={() => setModal(false)}>Oke</Button>
            </div>
          </Modal>
        </Section>

        <Section id="decor" title={SG.sections.decor}>
          <div className="flex flex-wrap items-end gap-10">
            <Logo />
            {NAV.map((n) => (
              <span key={n.key} className="flex flex-col items-center gap-2 text-yellow">
                <NavIcon name={n.key} />
                <span className="font-mono text-[12.5px] text-muted">{n.label}</span>
              </span>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-10">
            <Annotation arrow="after">Ini contoh anotasi</Annotation>
            <Annotation tone="pink" arrow="before" bend={-1}>
              White margin note
            </Annotation>
            <Arrow className="w-24 text-yellow" />
            <Squiggle className="h-3 w-32 text-pink" />
            <span className="marker font-display text-[26px] font-extrabold">Sapuan penanda</span>
          </div>
          <div className="mt-10 overflow-hidden">
            <Marquee items={STRIP} />
          </div>
        </Section>
      </div>
    </Container>
  )
}
