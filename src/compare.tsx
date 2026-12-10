'use client'

export function CompareRange({ start, label }: { start: number; label: string }) {
  return (
    <input
      className="compare-range"
      type="range"
      min={0}
      max={100}
      defaultValue={start}
      aria-label={label}
      onInput={(event) => event.currentTarget.closest<HTMLElement>('.compare')?.style.setProperty('--pos', `${event.currentTarget.value}%`)}
    />
  )
}
