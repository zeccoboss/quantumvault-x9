import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import BackgroundFX from './components/fx/BackgroundFX'
import BiometricOverlay from './components/fx/BiometricOverlay'
import FooterDisclaimer from './components/layout/FooterDisclaimer'
import TopHeader from './components/layout/TopHeader'
import ComplianceAuthorization from './pages/ComplianceAuthorization'
import Dashboard from './pages/Dashboard'
import VerificationTerminal from './pages/VerificationTerminal'

type Screen = 'dashboard' | 'verification' | 'compliance'

const pageVariants = {
  initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -14, filter: 'blur(6px)' },
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [cinematicOverlay, setCinematicOverlay] = useState(false)

  const actions = useMemo(
    () => ({
      goVerification: () => setScreen('verification'),
      goCompliance: () => setScreen('compliance'),
      goDashboard: () => setScreen('dashboard'),
      pulseOverlay: async (ms = 1200) => {
        setCinematicOverlay(true)
        await new Promise((r) => setTimeout(r, ms))
        setCinematicOverlay(false)
      },
    }),
    [],
  )

  return (
    <div className="min-h-dvh bg-vault-titanium text-white">
      <BackgroundFX />

      <div className="pointer-events-none fixed inset-0 z-10 scanlines" />
      <div className="pointer-events-none fixed inset-0 z-10 noise" />
      <div className="pointer-events-none fixed inset-0 z-10 redaction" />

      <div className="relative z-20 mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-4 pb-10 pt-6 md:px-6">
        <TopHeader />

        <main className="relative mt-5 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={screen}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.2, 0.9, 0.2, 1] }}
              className="relative"
            >
              {screen === 'dashboard' && (
                <Dashboard
                  onCompleteVerificationTunnel={async () => {
                    await actions.pulseOverlay(1300)
                    actions.goVerification()
                  }}
                />
              )}

              {screen === 'verification' && (
                <VerificationTerminal
                  onBack={actions.goDashboard}
                  onSubmitSuccess={async () => {
                    await actions.pulseOverlay(1350)
                    actions.goCompliance()
                  }}
                />
              )}

              {screen === 'compliance' && (
                <ComplianceAuthorization onBack={actions.goVerification} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <FooterDisclaimer />
      </div>

      <BiometricOverlay active={cinematicOverlay} />
    </div>
  )
}
