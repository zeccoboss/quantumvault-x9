import { motion } from 'framer-motion'
import { useMemo } from 'react'
import HoloSeal3D from '../fx/HoloSeal3D'
import useSessionTimer from '../../hooks/useSessionTimer'

function IndicatorDot({ color }: { color: 'cyan' | 'emerald' | 'amber' }) {
  const c =
    color === 'cyan' ? 'bg-vault-cyan shadow-glowCyan' : color === 'emerald' ? 'bg-vault-emerald shadow-glowEmerald' : 'bg-vault-amber shadow-glowAmber'
  return <span className={`inline-block h-2 w-2 rounded-full ${c} animate-pulseDot`} />
}

export default function TopHeader() {
  const startedAt = useMemo(() => Date.now(), [])
  const session = useSessionTimer(startedAt)

  return (
    <header className="hud-frame overflow-hidden px-5 py-5 md:px-7 md:py-6">
      <div className="hud-corner tl" />
      <div className="hud-corner tr" />
      <div className="hud-corner bl" />
      <div className="hud-corner br" />

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-4">
          <div className="mt-1">
            <HoloSeal3D />
          </div>
          <div>
            <motion.h1
              className="font-display text-3xl tracking-[0.14em] text-white md:text-4xl"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.2, 0.9, 0.2, 1] }}
            >
              QUANTUMVAULT <span className="text-vault-cyan">X9</span>
            </motion.h1>
            <p className="mt-2 max-w-2xl font-grotesk text-sm text-white/75 md:text-[15px]">
              Secure Asset Containment &amp; Verification System
              <br />
              <span className="text-white/55">Fictional Cyber Defense Simulation Environment</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-full border border-vault-cyan/30 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-[0.28em] text-vault-cyan shadow-glowCyan">
            CLASSIFIED
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
            <IndicatorDot color="cyan" />
            <div className="text-[11px] leading-tight">
              <div className="font-terminal text-white/75">SESSION</div>
              <div className="font-display tracking-[0.12em] text-white">{session}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
            <IndicatorDot color="emerald" />
            <div className="text-[11px] leading-tight">
              <div className="font-terminal text-white/75">QUANTUM ENCRYPTION</div>
              <div className="font-display tracking-[0.12em] text-vault-emerald">ACTIVE</div>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-2">
            <IndicatorDot color="amber" />
            <div className="text-[11px] leading-tight">
              <div className="font-terminal text-white/75">CLEARANCE</div>
              <div className="font-display tracking-[0.12em] text-vault-amber">LEVEL 4</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

