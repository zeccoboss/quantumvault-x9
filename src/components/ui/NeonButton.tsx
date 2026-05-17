import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

type Props = {
  label: string
  onClick?: () => void | Promise<void>
  variant?: 'cyan' | 'emerald' | 'amber'
  disabled?: boolean
  className?: string
}

export default function NeonButton({ label, onClick, variant = 'cyan', disabled, className }: Props) {
  const [ripples, setRipples] = useState<Array<{ id: string; x: number; y: number }>>([])

  const styles = useMemo(() => {
    switch (variant) {
      case 'emerald':
        return {
          ring: 'border-vault-emerald/35',
          glow: 'shadow-glowEmerald',
          text: 'text-vault-emerald',
          bg: 'from-vault-emerald/15 via-white/[0.05] to-white/[0.02]',
          sweep: 'via-vault-emerald/30',
        }
      case 'amber':
        return {
          ring: 'border-vault-amber/35',
          glow: 'shadow-glowAmber',
          text: 'text-vault-amber',
          bg: 'from-vault-amber/12 via-white/[0.05] to-white/[0.02]',
          sweep: 'via-vault-amber/35',
        }
      default:
        return {
          ring: 'border-vault-cyan/35',
          glow: 'shadow-glowCyan',
          text: 'text-vault-cyan',
          bg: 'from-vault-cyan/14 via-white/[0.05] to-white/[0.02]',
          sweep: 'via-vault-cyan/35',
        }
    }
  }, [variant])

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
        setRipples((r) => [...r, { id, x, y }].slice(-3))
        window.setTimeout(() => setRipples((r) => r.filter((rr) => rr.id !== id)), 650)
        onClick?.()
      }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.99 }}
      className={[
        'group relative w-full select-none overflow-hidden rounded-2xl border px-5 py-4 text-center font-display text-sm tracking-[0.22em] transition',
        'bg-gradient-to-b',
        styles.ring,
        styles.glow,
        disabled ? 'opacity-50' : 'opacity-100',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-vault-cyan/60',
        styles.bg,
        className ?? '',
      ].join(' ')}
    >
      {/* holographic scan sweep */}
      <span
        className={[
          'pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[130%] bg-gradient-to-r from-transparent to-transparent blur-sm',
          styles.sweep,
          'group-hover:animate-scan',
        ].join(' ')}
      />

      {/* ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className="pointer-events-none absolute block h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-[0.5px]"
          style={{
            left: r.x,
            top: r.y,
            animation: 'ripple 650ms ease-out forwards',
          }}
        />
      ))}

      <span className={['relative z-10', styles.text, 'drop-shadow-[0_0_10px_rgba(0,231,255,0.25)]'].join(' ')}>
        {label}
      </span>
    </motion.button>
  )
}

// local keyframe (kept in JS so we don't need extra CSS file)
const styleId = '__qvx9_ripple_keyframes__'
if (typeof document !== 'undefined' && !document.getElementById(styleId)) {
  const style = document.createElement('style')
  style.id = styleId
  style.innerHTML = `
  @keyframes ripple {
    0% { transform: translate(-50%,-50%) scale(1); opacity: 0.55; }
    100% { transform: translate(-50%,-50%) scale(26); opacity: 0; }
  }`
  document.head.appendChild(style)
}

