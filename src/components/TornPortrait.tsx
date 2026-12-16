import { IMAGES } from '../lib/images'
import { cx } from '../lib/cx'
import { ScribbleRings } from './Scribble'

/*
  A torn-paper cut-out: the portrait clipped by a jagged outline, with three
  ink layers (cyan, yellow, white) peeking out behind it at different offsets,
  and two scribbled rings around the lot.
*/
function torn(seed: number, n = 96, jag = 0.016) {
  let s = seed
  const rand = () => ((s = (s * 16807) % 2147483647) / 2147483647)
  const pts: string[] = []
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2
    // a head-and-shoulders silhouette: wider at the bottom, a tuft at the top
    const base = 0.42 + 0.06 * Math.sin(t * 2 + 0.6) + 0.04 * Math.cos(t * 3)
    const tuft = Math.exp(-((t - 4.95) ** 2) / 0.04) * 0.1
    const r = base + tuft + (rand() - 0.5) * jag * (i % 3 ? 1 : 2)
    const x = 50 + Math.cos(t) * r * 100
    const y = 52 + Math.sin(t) * r * 100 * 1.04
    pts.push(`${Math.max(0, Math.min(100, x)).toFixed(2)}% ${Math.max(0, Math.min(100, y)).toFixed(2)}%`)
  }
  return `polygon(${pts.join(',')})`
}

const SHAPE = torn(7)
const SHAPE_B = torn(19, 80, 0.026)

export function TornPortrait({ className, alt, rings = true }: { className?: string; alt: string; rings?: boolean }) {
  return (
    <div className={cx('group relative aspect-square', className)}>
      <div className="absolute inset-0 animate-wobble [animation-duration:7s]">
        <div className="absolute inset-0 -translate-x-[4%] -translate-y-[5%] -rotate-6 bg-cyan" style={{ clipPath: SHAPE_B }} />
        <div className="absolute inset-0 -translate-x-[6%] translate-y-[3%] rotate-[-3deg] bg-yellow" style={{ clipPath: SHAPE }} />
        <div className="absolute inset-0 translate-x-[5%] translate-y-[2%] rotate-[4deg] bg-pink" style={{ clipPath: SHAPE_B }} />
        <img
          src={IMAGES.portrait}
          alt={alt}
          width={900}
          height={900}
          className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-[var(--ease-spring)] group-hover:scale-[1.03] group-hover:-rotate-2"
          style={{ clipPath: SHAPE }}
        />
      </div>
      {rings && <ScribbleRings className="absolute -inset-[8%] size-[116%]" />}
    </div>
  )
}
