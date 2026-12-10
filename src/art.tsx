import type { Hair } from './shared'

type Point = [number, number]

const r1 = (value: number) => Math.round(value * 10) / 10
const path = (points: Point[]) => `M${points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')}`

function curve(points: Point[]) {
  let d = `M${r1(points[0][0])} ${r1(points[0][1])}`
  for (let i = 0; i < points.length - 1; i++) {
    const [p0, p1, p2, p3] = [points[i - 1] ?? points[i], points[i], points[i + 1], points[i + 2] ?? points[i + 1]]
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)} ${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)} ${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])} ${r1(p2[1])}`
  }
  return d
}
const range = (count: number) => Array.from({ length: count }, (_, index) => index)

function strand(kind: Hair, x: number, top: number, height: number, width: number): string {
  if (kind === 'liso') return `M${x} ${top}V${top + height}`
  if (kind === 'crespo') return path(range(15).map((i) => [x + (i % 2 ? width : -width), top + (height * i) / 14]))
  if (kind === 'ondulado') return path(range(49).map((i) => [x + width * Math.sin((i / 48) * Math.PI * 3), top + (height * i) / 48]))
  const turns = 3.5
  const lift = width * 1.3
  return path(
    range(97).map((i) => {
      const t = (i / 96) * turns * Math.PI * 2
      return [x + width * Math.sin(t), top + lift + ((height - 2 * lift) * t) / (turns * Math.PI * 2) - lift * Math.cos(t)]
    }),
  )
}

const LAYOUT: Record<Hair, { xs: number[]; width: number }> = {
  liso: { xs: [26, 38, 50, 62, 74], width: 0 },
  ondulado: { xs: [28, 42, 56, 70], width: 7 },
  cacheado: { xs: [28, 50, 72], width: 8 },
  crespo: { xs: [30, 50, 70], width: 6 },
}

export function HairArt({ kind }: { kind: Hair }) {
  const { xs, width } = LAYOUT[kind]
  return (
    <svg className="hair-art" viewBox="0 0 100 140" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={xs.map((x) => strand(kind, x, 14, 112, width)).join('')} />
    </svg>
  )
}

const STRANDS = ['text', 'accent', 'step-h', 'step-n', 'step-r']

export function MechaArt({ className = 'mecha-art' }: { className?: string }) {
  const strands = 9
  const thick = 30
  return (
    <svg className={className} viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" fill="none" strokeLinecap="round" aria-hidden="true">
      {range(strands).map((k) => (
        <path
          key={k}
          style={{ stroke: `var(--c-${STRANDS[k % 5]})` }}
          strokeWidth={thick + 2}
          d={path(range(61).map((i) => {
            const y = -60 + (1120 * i) / 60
            return [250 + k * thick + 150 * Math.sin((y / 1120) * Math.PI * 2.2 + 0.6) + (y / 1120) * 120, y]
          }))}
        />
      ))}
    </svg>
  )
}

const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}

export function FiberArt({ state }: { state: 'before' | 'after' }) {
  if (state === 'after')
    return (
      <svg className="fiber-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" strokeLinecap="round" style={{ background: 'var(--c-accent)', stroke: 'var(--c-accent-2)' }} aria-hidden="true">
        {range(14).map((k) => (
          <path key={k} style={k % 4 === 1 ? { stroke: 'rgb(255 255 255 / 0.75)' } : undefined} strokeWidth={k % 4 === 1 ? 4 : 9} d={path(range(41).map((i) => [40 + k * 24 + 26 * Math.sin((i / 40) * Math.PI * 2.4 + k * 0.05), -20 + (540 * i) / 40]))} />
        ))}
      </svg>
    )
  const random = seeded(7)
  return (
    <svg className="fiber-art" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" strokeLinecap="round" style={{ background: 'var(--c-surface)', stroke: 'color-mix(in srgb, var(--c-muted) 70%, var(--c-surface))' }} aria-hidden="true">
      {range(34).map((k) => {
        const x = -10 + k * 12.5 + random() * 8
        const points: Point[] = range(13).map((i) => [x + 18 * Math.sin(i * 0.9 + k) + (random() - 0.5) * (10 + i * 4), -20 + i * 45 + (random() - 0.5) * 20])
        return <path key={k} strokeWidth={1.5 + random() * 2.5} d={curve(points)} />
      })}
    </svg>
  )
}

export function Sticker({ id, text }: { id: string; text: string }) {
  const words = text.trim()
  if (!words) return null
  const ring = `${words} ✦ `.repeat(Math.max(1, Math.round(42 / (words.length + 3))))

  return (
    <svg className="sticker" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id={`anel-${id}`} d="M100 100m-76 0a76 76 0 1 1 152 0a76 76 0 1 1-152 0" />
      </defs>
      <circle cx="100" cy="100" r="99" style={{ fill: 'var(--c-step-n)' }} />
      <text className="sticker-text" style={{ fill: 'var(--c-step-text)' }}>
        <textPath href={`#anel-${id}`} textLength="477" lengthAdjust="spacing">
          {ring}
        </textPath>
      </text>
      <path d={strand('cacheado', 100, 70, 60, 9)} fill="none" style={{ stroke: 'var(--c-step-text)' }} strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
