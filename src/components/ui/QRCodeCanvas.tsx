import { useEffect, useRef } from 'react'
import QRCode from 'qrcode'

export default function QRCodeCanvas({
  value,
  size = 140,
}: {
  value: string
  size?: number
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    QRCode.toCanvas(canvas, value, {
      width: size,
      margin: 1,
      color: {
        dark: '#00e7ff',
        light: '#00000000',
      },
    }).catch(() => {
      // ignore: purely cosmetic
    })
  }, [size, value])

  return (
    <div className="rounded-xl border border-vault-cyan/25 bg-black/25 p-3 shadow-[0_0_40px_rgba(0,231,255,0.10)]">
      <canvas ref={canvasRef} width={size} height={size} />
      <div className="mt-2 text-center font-terminal text-[10px] tracking-[0.22em] text-white/60">
        WALLET VISUALIZATION
      </div>
    </div>
  )
}

