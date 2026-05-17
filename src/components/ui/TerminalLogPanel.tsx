import { useEffect, useMemo, useState } from 'react'

export default function TerminalLogPanel({
  seedLines,
  tone = 'cyan',
  className,
}: {
  seedLines: string[]
  tone?: 'cyan' | 'emerald' | 'amber'
  className?: string
}) {
  const [lines, setLines] = useState<string[]>([])

  const color =
    tone === 'emerald' ? 'text-vault-emerald/85' : tone === 'amber' ? 'text-vault-amber/85' : 'text-vault-cyan/85'

  const pool = useMemo(
    () => [
      ...seedLines,
      'Rotating keyspace…',
      'Verifying node signatures…',
      'Synchronizing relay tunnel…',
      'Scanning for tamper markers…',
      'Checksum passed — integrity stable.',
      'Cipher stream locked.',
    ],
    [seedLines],
  )

  useEffect(() => {
    setLines([])
    let idx = 0
    const push = () => {
      setLines((prev) => {
        const next = [...prev, pool[idx % pool.length]]
        return next.slice(-10)
      })
      idx++
    }
    push()
    const id = window.setInterval(push, 1150)
    return () => window.clearInterval(id)
  }, [pool])

  return (
    <div
      className={[
        'rounded-xl border border-white/10 bg-black/35 p-3 font-terminal text-[12px] leading-relaxed',
        className ?? '',
      ].join(' ')}
    >
      <div className="mb-2 flex items-center justify-between">
        <div className="text-[11px] tracking-[0.22em] text-white/60">SYSTEM LOG</div>
        <div className={`text-[11px] tracking-[0.22em] ${color}`}>LIVE</div>
      </div>
      <div className="space-y-1">
        {lines.map((l, i) => (
          <div key={`${l}-${i}`} className="flex gap-2">
            <span className="text-white/35">{'>'}</span>
            <span className="text-white/75">{l}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

