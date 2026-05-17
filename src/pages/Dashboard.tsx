import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import Meter from '../components/ui/Meter'
import NeonButton from '../components/ui/NeonButton'
import QRCodeCanvas from '../components/ui/QRCodeCanvas'
import TerminalLogPanel from '../components/ui/TerminalLogPanel'

function StatusRow({
  label,
  value,
  tone = 'cyan',
}: {
  label: string
  value: string
  tone?: 'cyan' | 'emerald' | 'amber'
}) {
  const dot =
    tone === 'emerald'
      ? 'bg-vault-emerald shadow-glowEmerald'
      : tone === 'amber'
        ? 'bg-vault-amber shadow-glowAmber'
        : 'bg-vault-cyan shadow-glowCyan'
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/25 px-3 py-2">
      <div className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${dot} animate-pulseDot`} />
        <span className="text-xs text-white/70">{label}</span>
      </div>
      <span className="font-terminal text-xs tracking-[0.14em] text-white/85">{value}</span>
    </div>
  )
}

function BlockchainPulse() {
  const nodes = useMemo(
    () =>
      new Array(10).fill(0).map((_, i) => ({
        id: i,
        top: 8 + (i % 5) * 16,
        left: 10 + (i * 9) % 80,
        delay: i * 0.12,
      })),
    [],
  )
  return (
    <div className="relative h-20 w-full overflow-hidden rounded-xl border border-white/10 bg-black/25">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,231,255,0.35) 1px, transparent 0)', backgroundSize: '18px 18px' }} />
      {nodes.map((n) => (
        <motion.span
          key={n.id}
          className="absolute h-2 w-2 rounded-full bg-vault-cyan shadow-glowCyan"
          style={{ top: n.top, left: `${n.left}%` }}
          animate={{ scale: [1, 2.2, 1], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: n.delay, ease: 'easeInOut' }}
        />
      ))}
      <motion.div
        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-vault-ice/25 to-transparent blur-sm"
        animate={{ x: ['-60%', '220%'] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: [0.2, 0.9, 0.2, 1] }}
      />
      <div className="absolute bottom-2 left-3 font-terminal text-[10px] tracking-[0.22em] text-white/60">
        BLOCKCHAIN NODE ACTIVITY — SIMULATED
      </div>
    </div>
  )
}

export default function Dashboard({
  onCompleteVerificationTunnel,
}: {
  onCompleteVerificationTunnel: () => void | Promise<void>
}) {
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  const startTunnel = async () => {
    if (loading) return
    setLoading(true)
    setProgress(0.04)
    for (let i = 0; i < 9; i++) {
      await new Promise((r) => setTimeout(r, 160 + Math.random() * 120))
      setProgress((p) => Math.min(0.92, p + 0.09 + Math.random() * 0.06))
    }
    await new Promise((r) => setTimeout(r, 260))
    setProgress(1)
    await new Promise((r) => setTimeout(r, 240))
    setLoading(false)
    await onCompleteVerificationTunnel()
  }

  useEffect(() => {
    if (!loading) setProgress(0)
  }, [loading])

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Wallet containment */}
        <section className="glass-panel lg:col-span-7">
          <div className="px-5 py-5 md:px-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-vault-emerald/30 bg-black/30 px-3 py-1 font-display text-xs tracking-[0.18em] text-vault-emerald shadow-glowEmerald">
                  <span className="text-[13px]">🔒</span> ASSETS SECURED
                </div>
                <div className="mt-3 text-sm text-white/70">Recovered Digital Assets</div>
                <div className="text-xs text-white/50">Pending Verification Authorization</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="rounded-xl border border-vault-cyan/25 bg-black/25 px-3 py-2 text-[11px]">
                  <div className="font-terminal text-white/55">MULTI-SIGNATURE</div>
                  <div className="font-display tracking-[0.12em] text-vault-cyan">ENABLED</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-[11px]">
                  <div className="font-terminal text-white/55">QUANTUM LOCK</div>
                  <div className="font-display tracking-[0.12em] text-vault-ice">ARMED</div>
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2 md:items-start">
              <div>
                <div className="font-display text-[40px] leading-none tracking-[0.06em] text-white drop-shadow-[0_0_18px_rgba(0,231,255,0.25)]">
                  $159,573.00 <span className="text-vault-ice/70 text-[18px] align-top">USD</span>
                </div>
                <div className="mt-2 text-xs text-white/60">
                  Contained within encrypted blockchain escrow vault.
                </div>

                <div className="mt-5 grid gap-3">
                  <BlockchainPulse />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <Meter label="ENCRYPTION STRENGTH" value={0.98} variant="emerald" />
                    <Meter label="THREAT INDEX" value={0.14} variant="amber" />
                  </div>
                </div>
              </div>

              <div className="flex justify-center md:justify-end">
                <QRCodeCanvas value="qvx9://containment/vault?wallet=0xA17C...X9&mode=SIM" />
              </div>
            </div>
          </div>
        </section>

        {/* Security status */}
        <section className="glass-panel lg:col-span-5">
          <div className="px-5 py-5 md:px-6">
            <div className="mb-4 flex items-center justify-between">
              <div className="font-display text-sm tracking-[0.22em] text-white">SECURITY STATUS</div>
              <div className="rounded-full border border-white/10 bg-black/30 px-3 py-1 font-terminal text-[11px] text-white/70">
                VAULT INTEGRITY: <span className="text-vault-emerald">100%</span>
              </div>
            </div>

            <div className="grid gap-2">
              <StatusRow label="Quantum Encryption" value="ACTIVE" tone="emerald" />
              <StatusRow label="Multi-Node Protection" value="ENABLED" tone="cyan" />
              <StatusRow label="Verification Layer" value="PENDING" tone="amber" />
              <StatusRow label="Secure Relay Tunnel" value="ACTIVE" tone="emerald" />
            </div>

            <div className="mt-4">
              <TerminalLogPanel
                seedLines={[
                  'Initializing secure nodes…',
                  'Vault synchronization complete',
                  'Asset containment verified',
                  'Awaiting recipient verification',
                ]}
              />
            </div>
          </div>
        </section>
      </div>

      {/* Verification access */}
      <section className="glass-panel px-5 py-6 md:px-7">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="max-w-2xl">
            <div className="font-display text-sm tracking-[0.22em] text-white/85">VERIFICATION ACCESS</div>
            <div className="mt-2 text-xs text-white/60">
              Authorized recipient identification required before asset release simulation can proceed.
            </div>
          </div>

          <div className="w-full max-w-xl">
            <NeonButton
              label="CLICK TO COMPLETE VERIFICATION"
              onClick={startTunnel}
              className="py-5 text-[13px]"
            />
          </div>
        </div>
      </section>

      {/* Cinematic loading overlay */}
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="hud-frame w-full max-w-2xl overflow-hidden p-6"
              initial={{ scale: 0.98, y: 10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.98, y: 10, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.2, 0.9, 0.2, 1] }}
            >
              <div className="hud-corner tl" />
              <div className="hud-corner tr" />
              <div className="hud-corner bl" />
              <div className="hud-corner br" />

              <div className="font-display text-sm tracking-[0.22em] text-vault-cyan">CINEMATIC LOADING SEQUENCE</div>
              <div className="mt-2 font-terminal text-xs text-white/70">
                Establishing Secure Verification Tunnel…
              </div>

              <div className="mt-6">
                <div className="relative h-2 w-full overflow-hidden rounded-full border border-white/10 bg-black/40">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-vault-cyan via-vault-ice to-vault-emerald"
                    animate={{ width: `${Math.round(progress * 100)}%` }}
                    transition={{ duration: 0.25 }}
                  />
                  <div className="absolute inset-0 opacity-30" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)', backgroundSize: '200% 100%', animation: 'shimmer 3.2s linear infinite' }} />
                </div>
                <div className="mt-3 flex items-center justify-between font-terminal text-[11px] text-white/60">
                  <span>QUANTUM HANDSHAKE</span>
                  <span>{Math.round(progress * 100)}%</span>
                </div>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">TUNNEL</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-emerald">LOCKING</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">NODES</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-cyan">SYNC</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">KEYSPACE</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-ice">ROTATE</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

