import { useEffect, useMemo, useState } from 'react'

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export default function useSessionTimer(startedAtMs = Date.now()) {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const elapsed = Math.max(0, Math.floor((now - startedAtMs) / 1000))
  const mm = Math.floor(elapsed / 60)
  const ss = elapsed % 60

  return useMemo(() => `${pad(mm)}:${pad(ss)}`, [mm, ss])
}

