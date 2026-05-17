import { motion } from 'framer-motion'

export default function ProgressBar({
  value,
  variant = 'cyan',
  label,
}: {
  value: number // 0..1
  variant?: 'cyan' | 'emerald' | 'amber'
  label?: string
}) {
  const v = Math.max(0, Math.min(1, value))
  const bar =
    variant === 'emerald'
      ? 'from-vault-emerald/70 via-vault-emerald to-vault-ice/50'
      : variant === 'amber'
        ? 'from-vault-amber/70 via-vault-amber to-vault-ice/40'
        : 'from-vault-cyan/70 via-vault-cyan to-vault-ice/40'

  return (
    <div className="w-full">
      {label ? <div className="mb-2 flex items-center justify-between text-[11px] text-white/70">{label}</div> : null}
      <div className="relative h-2 w-full overflow-hidden rounded-full border border-white/10 bg-black/35">
        <motion.div
          className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${bar}`}
          initial={{ width: 0 }}
          animate={{ width: `${Math.round(v * 100)}%` }}
          transition={{ duration: 0.55, ease: [0.2, 0.9, 0.2, 1] }}
        />
        <div className="absolute inset-0 opacity-30" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)', backgroundSize: '200% 100%', animation: 'shimmer 4.5s linear infinite' }} />
      </div>
    </div>
  )
}

