import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import NeonButton from '../components/ui/NeonButton'
import ProgressBar from '../components/ui/ProgressBar'
import TerminalLogPanel from '../components/ui/TerminalLogPanel'
import UploadDropzone from '../components/ui/UploadDropzone'

function Field({
  label,
  placeholder,
  value,
  onChange,
  type = 'text',
}: {
  label: string
  placeholder: string
  value: string
  onChange: (v: string) => void
  type?: string
}) {
  return (
    <label className="block">
      <div className="mb-2 font-terminal text-[11px] tracking-[0.22em] text-white/60">{label}</div>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-black/35 px-4 py-3 text-sm text-white/90 outline-none placeholder:text-white/30 focus:border-vault-cyan/45 focus:shadow-glowCyan"
      />
    </label>
  )
}

export default function VerificationTerminal({
  onBack,
  onSubmitSuccess,
}: {
  onBack: () => void
  onSubmitSuccess: () => void | Promise<void>
}) {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [wallet, setWallet] = useState('')

  const [idOk, setIdOk] = useState(false)
  const [sigOk, setSigOk] = useState(false)
  const ready = fullName && phone && email && address && wallet && idOk && sigOk

  const [submitting, setSubmitting] = useState(false)
  const [progress, setProgress] = useState(0)

  const logs = useMemo(
    () => [
      'RECIPIENT VERIFICATION TERMINAL ONLINE',
      'Secure authentication overlays: ENABLED',
      'Biometric scan effects: ARMED',
      'Awaiting recipient payload…',
    ],
    [],
  )

  const submit = async () => {
    if (!ready || submitting) return
    setSubmitting(true)
    setProgress(0.06)
    for (let i = 0; i < 11; i++) {
      await new Promise((r) => setTimeout(r, 170 + Math.random() * 140))
      setProgress((p) => Math.min(0.95, p + 0.08 + Math.random() * 0.06))
    }
    await new Promise((r) => setTimeout(r, 250))
    setProgress(1)
    await new Promise((r) => setTimeout(r, 320))
    setSubmitting(false)
    await onSubmitSuccess()
  }

  return (
    <div className="space-y-6">
      <section className="hud-frame overflow-hidden px-5 py-6 md:px-7">
        <div className="hud-corner tl" />
        <div className="hud-corner tr" />
        <div className="hud-corner bl" />
        <div className="hud-corner br" />

        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="font-display text-base tracking-[0.24em] text-white">RECIPIENT VERIFICATION TERMINAL</div>
            <div className="mt-2 text-sm text-white/70">
              Authorized recipient identification required before asset release.
            </div>
          </div>

          <button
            type="button"
            onClick={onBack}
            className="self-start rounded-xl border border-white/10 bg-black/30 px-4 py-2 font-terminal text-[11px] tracking-[0.22em] text-white/70 hover:border-vault-cyan/35"
          >
            ⟵ RETURN TO DASHBOARD
          </button>
        </div>

        {/* terminal + assistant */}
        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="glass-panel p-5">
              <div className="grid gap-4 md:grid-cols-2">
                <Field
                  label="Receiver Full Name"
                  placeholder="Enter recipient legal name"
                  value={fullName}
                  onChange={setFullName}
                />
                <Field
                  label="Phone Number"
                  placeholder="+1 (___) ___-____"
                  value={phone}
                  onChange={setPhone}
                />
                <Field
                  label="Email Address"
                  placeholder="recipient@securemail.example"
                  value={email}
                  onChange={setEmail}
                  type="email"
                />
                <Field
                  label="Home Address"
                  placeholder="Street, City, Region, Postal"
                  value={address}
                  onChange={setAddress}
                />
                <div className="md:col-span-2">
                  <Field
                    label="Crypto Wallet Address"
                    placeholder="0x... / bc1... (simulation input)"
                    value={wallet}
                    onChange={setWallet}
                  />
                </div>
              </div>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <UploadDropzone
                  title="Upload Identification"
                  subtitle="Passport / ID Upload"
                  accept="image/*,application/pdf"
                  onVerified={() => setIdOk(true)}
                />
                <UploadDropzone
                  title="Upload Authorization Signature"
                  subtitle="Signature Upload"
                  accept="image/*,application/pdf"
                  onVerified={() => setSigOk(true)}
                />
              </div>

              <div className="mt-5">
                <NeonButton
                  label="SUBMIT VERIFICATION"
                  variant="emerald"
                  disabled={!ready || submitting}
                  onClick={submit}
                />
                <div className="mt-2 text-center font-terminal text-[11px] text-white/55">
                  {ready ? 'Payload ready for encrypted handoff.' : 'Complete all fields + uploads to unlock submission.'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="glass-panel p-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="font-terminal text-[11px] tracking-[0.22em] text-white/60">AI SECURITY ASSISTANT</div>
                <div className="rounded-full border border-vault-emerald/25 bg-black/35 px-3 py-1 font-terminal text-[10px] tracking-[0.22em] text-vault-emerald">
                  ONLINE
                </div>
              </div>
              <div className="text-sm text-white/70">
                AI Security Core Online
                <div className="mt-2 text-xs text-white/55">
                  Monitoring input entropy, signature authenticity, and relay tunnel integrity (simulation).
                </div>
              </div>

              <div className="mt-4">
                <TerminalLogPanel seedLines={logs} tone="cyan" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* submission overlay */}
      <AnimatePresence>
        {submitting ? (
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

              <div className="font-display text-sm tracking-[0.22em] text-vault-emerald">SECURE VERIFICATION IN PROGRESS</div>
              <div className="mt-2 font-terminal text-xs text-white/70">
                Simulating encrypted data transfer… &nbsp;|&nbsp; Validating documents… &nbsp;|&nbsp; Confirming recipient keys…
              </div>

              <div className="mt-6">
                <ProgressBar value={progress} variant="emerald" label="VERIFICATION PIPELINE" />
                <div className="mt-3 flex items-center justify-between font-terminal text-[11px] text-white/60">
                  <span>TRANSFER CHANNEL</span>
                  <span>{Math.round(progress * 100)}%</span>
                </div>
              </div>

              {/* biometric animation */}
              <div className="mt-6 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">RETINA SCAN</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-cyan">RUNNING</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">FINGERPRINT</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-ice">MATCH</div>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/30 p-3">
                  <div className="font-terminal text-[10px] tracking-[0.22em] text-white/55">NEURAL-AUTH</div>
                  <div className="mt-1 font-display tracking-[0.12em] text-vault-emerald">CONFIRM</div>
                </div>
              </div>

              <motion.div
                className="mt-6 h-24 w-full overflow-hidden rounded-xl border border-vault-cyan/20 bg-black/30"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, repeat: Infinity, repeatType: 'mirror' }}
              >
                <div className="h-full w-full" style={{ background: 'radial-gradient(circle at 30% 40%, rgba(0,231,255,0.25), transparent 55%), radial-gradient(circle at 70% 60%, rgba(37,244,167,0.18), transparent 55%)' }} />
                <motion.div
                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-vault-cyan/25 to-transparent blur-sm"
                  animate={{ x: ['-60%', '220%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: [0.2, 0.9, 0.2, 1] }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

