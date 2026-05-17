import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import Meter from '../components/ui/Meter'
import NeonButton from '../components/ui/NeonButton'
import ProgressBar from '../components/ui/ProgressBar'
import TerminalLogPanel from '../components/ui/TerminalLogPanel'

function ThreatGraph() {
  const points = useMemo(() => {
    const arr = []
    for (let i = 0; i <= 18; i++) {
      const x = (i / 18) * 220
      const y = 54 - Math.sin(i / 2.3) * 18 - (i % 3) * 4
      arr.push([x, y] as const)
    }
    return arr
  }, [])
  const d = `M ${points.map(([x, y]) => `${x} ${y}`).join(' L ')}`
  return (
    <div className="rounded-xl border border-white/10 bg-black/35 p-3">
      <div className="mb-2 flex items-center justify-between text-[11px] text-white/70">
        <span className="tracking-[0.18em]">THREAT DETECTION GRAPH</span>
        <span className="font-terminal text-vault-amber/90">LOW</span>
      </div>
      <svg width="100%" height="78" viewBox="0 0 220 78" className="overflow-visible">
        <defs>
          <linearGradient id="qvx9_grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#00e7ff" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#ffb020" stopOpacity="0.55" />
            <stop offset="1" stopColor="#25f4a7" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <path d={d} fill="none" stroke="url(#qvx9_grad)" strokeWidth="2.5" />
        <path d={`${d} L 220 78 L 0 78 Z`} fill="url(#qvx9_grad)" opacity="0.2" />
        <motion.circle
          r="4"
          fill="#ffb020"
          animate={{
            cx: points.map((p) => p[0]),
            cy: points.map((p) => p[1]),
          }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
        />
      </svg>
    </div>
  )
}

function NodeMonitor() {
  const nodes = useMemo(
    () =>
      new Array(12).fill(0).map((_, i) => ({
        id: i,
        x: 10 + (i * 7) % 86,
        y: 14 + ((i * 13) % 48),
        delay: i * 0.11,
      })),
    [],
  )
  return (
    <div className="relative h-28 overflow-hidden rounded-xl border border-white/10 bg-black/35 p-3">
      <div className="mb-2 flex items-center justify-between text-[11px] text-white/70">
        <span className="tracking-[0.18em]">LIVE SECURITY FEED</span>
        <span className="font-terminal text-vault-cyan/90">NODES: 12</span>
      </div>
      <div className="absolute inset-x-3 bottom-3 top-9 rounded-lg border border-vault-cyan/15 bg-black/20">
        <div className="absolute inset-0 opacity-35" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
        {nodes.map((n) => (
          <motion.span
            key={n.id}
            className="absolute h-2 w-2 rounded-full bg-vault-cyan shadow-glowCyan"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            animate={{ scale: [1, 2.1, 1], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.6, repeat: Infinity, delay: n.delay, ease: 'easeInOut' }}
          />
        ))}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-vault-ice/20 to-transparent blur-sm"
          animate={{ x: ['-60%', '220%'] }}
          transition={{ duration: 2.9, repeat: Infinity, ease: [0.2, 0.9, 0.2, 1] }}
        />
      </div>
    </div>
  )
}

export default function ComplianceAuthorization({ onBack }: { onBack: () => void }) {
  const [authorizing, setAuthorizing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  const authorize = async () => {
    if (authorizing) return
    setDone(false)
    setAuthorizing(true)
    setProgress(0.05)
    for (let i = 0; i < 12; i++) {
      await new Promise((r) => setTimeout(r, 150 + Math.random() * 140))
      setProgress((p) => Math.min(0.96, p + 0.07 + Math.random() * 0.06))
    }
    await new Promise((r) => setTimeout(r, 260))
    setProgress(1)
    await new Promise((r) => setTimeout(r, 280))
    setAuthorizing(false)
    setDone(true)
    window.setTimeout(() => setDone(false), 2600)
  }

  return (
    <div className="space-y-6">
      <section className="glass-panel px-5 py-6 md:px-7">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-vault-emerald/30 bg-black/30 px-3 py-1 font-display text-xs tracking-[0.18em] text-vault-emerald shadow-glowEmerald">
              ✅ VERIFICATION SUCCESSFUL
            </div>
            <div className="mt-3 text-sm text-white/70">Recipient verification completed successfully.</div>
            <div className="text-xs text-white/55">Final authorization required for secure transfer simulation.</div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="self-start rounded-xl border border-white/10 bg-black/30 px-4 py-2 font-terminal text-[11px] tracking-[0.22em] text-white/70 hover:border-vault-cyan/35"
          >
            ⟵ BACK TO TERMINAL
          </button>
        </div>
      </section>

      <section className="hud-frame overflow-hidden px-5 py-6 md:px-7">
        <div className="hud-corner tl" />
        <div className="hud-corner tr" />
        <div className="hud-corner bl" />
        <div className="hud-corner br" />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-vault-amber/25 bg-gradient-to-b from-vault-amber/10 via-black/35 to-black/30 p-5 shadow-glowAmber">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="font-display text-sm tracking-[0.22em] text-vault-amber">COMPLIANCE NOTICE</div>
                  <div className="mt-2 text-sm text-white/75">
                    Regulatory compliance review initiated.
                    <br />
                    Secure processing authorization required before transfer simulation can proceed.
                  </div>
                </div>
                <motion.div
                  className="rounded-full border border-vault-amber/35 bg-black/35 px-3 py-2 font-terminal text-[10px] tracking-[0.22em] text-vault-amber"
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  SEAL: ROTATING
                </motion.div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/35 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">CLEARANCE</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-white">LEVEL 4</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">REVIEW</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-amber">PENDING</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">MODE</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-cyan">SIMULATION</div>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <NeonButton label="AUTHORIZE SECURE TRANSFER" variant="cyan" onClick={authorize} />
              <AnimatePresence>
                {done ? (
                  <motion.div
                    className="mt-3 rounded-xl border border-vault-emerald/25 bg-black/35 px-4 py-3 font-terminal text-[11px] text-vault-emerald shadow-glowEmerald"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                  >
                    TRANSFER SIMULATION AUTHORIZED — escrow vault remains contained (no real transactions).
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid gap-4">
              <NodeMonitor />
              <ThreatGraph />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <Meter label="RELAY TUNNEL STABILITY" value={0.93} variant="emerald" />
                <Meter label="ENCRYPTION KEY ROTATION" value={0.81} variant="cyan" />
              </div>

              <TerminalLogPanel
                tone="cyan"
                seedLines={[
                  'Verifying credentials…',
                  'Initializing blockchain relay…',
                  'Vault integrity confirmed…',
                  'Awaiting compliance authorization…',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* terminal confirmation overlay */}
      <AnimatePresence>
        {authorizing ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="hud-frame w-full max-w-2xl overflow-hidden p-6"
              initial={{ scale: 0.98, y: 12, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <div className="hud-corner tl" />
              <div className="hud-corner tr" />
              <div className="hud-corner bl" />
              <div className="hud-corner br" />

              <div className="font-display text-sm tracking-[0.22em] text-vault-cyan">TERMINAL CONFIRMATION</div>
              <div className="mt-2 font-terminal text-xs text-white/70">
                Authorizing secure transfer simulation… &nbsp;|&nbsp; Generating clearance token… &nbsp;|&nbsp; Confirming relay locks…
              </div>

              <div className="mt-6">
                <ProgressBar value={progress} variant="cyan" label="AUTHORIZATION SEQUENCE" />
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">TOKEN</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-cyan">MINT</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">VAULT</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-emerald">LOCK</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">RELAY</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-ice">ARM</div>
                </div>
              </div>

              <div className="mt-6 rounded-xl border border-vault-cyan/20 bg-black/30 p-3 font-terminal text-[11px] text-white/70">
                <div className="flex items-center justify-between">
                  <span className="tracking-[0.22em] text-white/60">CONFIRMATION CODE</span>
                  <span className="text-vault-cyan">QVX9-{Math.random().toString(16).slice(2, 6).toUpperCase()}</span>
                </div>
                <div className="mt-2 text-white/60">
                  No real payment systems, financial processing, or external APIs are involved. This is an on-screen cinematic
                  simulation only.
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

