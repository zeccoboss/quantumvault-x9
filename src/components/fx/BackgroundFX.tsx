import { useEffect, useMemo, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  a: number
}

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min
}

export default function BackgroundFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const particles = useMemo(() => {
    const arr: Particle[] = []
    for (let i = 0; i < 110; i++) {
      arr.push({
        x: rand(0, 1),
        y: rand(0, 1),
        vx: rand(-0.00018, 0.00018),
        vy: rand(0.00005, 0.0003),
        r: rand(0.6, 2.2),
        a: rand(0.12, 0.75),
      })
    }
    return arr
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    const dpr = Math.min(window.devicePixelRatio ?? 1, 2)

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      // soft background glow
      const g = ctx.createRadialGradient(w * 0.35, h * 0.08, 40, w * 0.35, h * 0.08, Math.max(w, h))
      g.addColorStop(0, 'rgba(0,231,255,0.08)')
      g.addColorStop(0.55, 'rgba(37,244,167,0.05)')
      g.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)

      // grid
      ctx.save()
      ctx.globalAlpha = 0.12
      ctx.strokeStyle = 'rgba(0,231,255,0.22)'
      ctx.lineWidth = 1
      const step = 56
      for (let x = (Date.now() / 40) % step; x < w; x += step) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }
      for (let y = (Date.now() / 60) % step; y < h; y += step) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(w, y)
        ctx.stroke()
      }
      ctx.restore()

      // particles + links (node activity)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -0.1) p.x = 1.1
        if (p.x > 1.1) p.x = -0.1
        if (p.y < -0.1) p.y = 1.1
        if (p.y > 1.1) p.y = -0.1
      }

      // links
      ctx.save()
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        const ax = a.x * w
        const ay = a.y * h
        for (let j = i + 1; j < i + 8 && j < particles.length; j++) {
          const b = particles[j]
          const bx = b.x * w
          const by = b.y * h
          const dx = ax - bx
          const dy = ay - by
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.globalAlpha = (1 - dist / 150) * 0.22
            ctx.strokeStyle = 'rgba(127,231,255,0.55)'
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.stroke()
          }
        }
      }
      ctx.restore()

      // nodes
      for (const p of particles) {
        const x = p.x * w
        const y = p.y * h
        ctx.beginPath()
        ctx.fillStyle = `rgba(0,231,255,${p.a})`
        ctx.arc(x, y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // encrypted data streams
      ctx.save()
      ctx.globalAlpha = 0.16
      ctx.fillStyle = 'rgba(0,231,255,0.9)'
      ctx.font = '12px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      const cols = 20
      const colW = w / cols
      for (let i = 0; i < cols; i++) {
        const y0 = ((Date.now() / 18) * (i % 2 === 0 ? 1 : 0.7)) % (h + 320)
        const x0 = i * colW + (i % 2 === 0 ? 10 : 26)
        for (let k = 0; k < 14; k++) {
          const y = y0 - k * 22
          if (y < -30 || y > h + 30) continue
          const str = Math.random().toString(16).slice(2, 6).toUpperCase()
          ctx.fillText(str, x0, y)
        }
      }
      ctx.restore()

      raf = window.requestAnimationFrame(draw)
    }

    resize()
    draw()

    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
      window.cancelAnimationFrame(raf)
    }
  }, [particles])

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-vault-titanium bg-vaultRadial" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-b from-vault-navy/60 via-transparent to-black/70" />
    </div>
  )
}

