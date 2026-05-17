import { AnimatePresence, motion } from 'framer-motion'

export default function BiometricOverlay({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          className="pointer-events-none fixed inset-0 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className="absolute inset-0 bg-black/55" />

          {/* scan sweep */}
          <motion.div
            className="absolute inset-y-0 left-0 w-[38%] bg-gradient-to-r from-transparent via-vault-cyan/30 to-transparent blur-md"
            initial={{ x: '-60%', opacity: 0 }}
            animate={{ x: '220%', opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.15, 0.85, 0.2, 1] }}
          />

          {/* retina target */}
          <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 rounded-full border border-vault-cyan/40 shadow-[0_0_50px_rgba(0,231,255,0.12)]" />
            <div className="absolute inset-10 rounded-full border border-vault-ice/25" />
            <div className="absolute inset-[72px] rounded-full border border-vault-cyan/25" />
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-vault-cyan/50 to-transparent" />
            <div className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-vault-cyan/50 to-transparent" />
          </div>

          {/* terminal confirm text */}
          <div className="absolute bottom-10 left-1/2 w-[min(880px,92vw)] -translate-x-1/2 rounded-2xl border border-vault-cyan/20 bg-black/30 px-5 py-4 font-terminal text-[12px] text-vault-ice/90">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="tracking-[0.2em] text-vault-cyan/90">SECURE TRANSITION SEQUENCE</span>
              <span className="text-vault-emerald/80">ENCRYPTED HANDOFF: ACTIVE</span>
            </div>
            <div className="mt-2 text-white/70">
              Establishing quantum verification tunnel… &nbsp;|&nbsp; Executing biometric handshake… &nbsp;|&nbsp;
              Sanitizing session artifacts…
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

