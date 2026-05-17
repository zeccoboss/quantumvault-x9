import { motion } from 'framer-motion'

export default function Meter({
  label,
  value,
  variant = 'cyan',
}: {
  label: string
  value: number // 0..1
  variant?: 'cyan' | 'emerald' | 'amber'
}) {
  const v = Math.max(0, Math.min(1, value))
  const fg =
    variant === 'emerald'
      ? 'bg-vault-emerald'
      : variant === 'amber'
        ? 'bg-vault-amber'
        : 'bg-vault-cyan'

  return (
    <div className="rounded-xl border border-white/10 bg-black/35 p-3">
      <div className="mb-2 flex items-center justify-between text-[11px] text-white/70">
        <span className="tracking-[0.18em]">{label}</span>
        <span className="font-terminal text-white/60">{Math.round(v * 100)}%</span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className={`absolute inset-y-0 left-0 ${fg}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.round(v * 100)}%` }}
          transition={{ duration: 0.55, ease: [0.2, 0.9, 0.2, 1] }}
        />
        <div className="absolute inset-0 opacity-30" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)', backgroundSize: '220% 100%', animation: 'shimmer 5.5s linear infinite' }} />
      </div>
    </div>
  )
}

