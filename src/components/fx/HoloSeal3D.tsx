import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export default function HoloSeal3D() {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const [webglOk, setWebglOk] = useState(true)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer | null = null
    try {
      const w = host.clientWidth
      const h = host.clientHeight

      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100)
      camera.position.set(0, 0, 6)

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio ?? 1, 2))
      renderer.setSize(w, h)
      host.appendChild(renderer.domElement)

      const group = new THREE.Group()
      scene.add(group)

      const wireMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#00e7ff'),
        wireframe: true,
        transparent: true,
        opacity: 0.75,
      })

      const innerMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#7fe7ff'),
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      })

      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.34, 140, 12), wireMat)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.03, 10, 110), innerMat)
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.02, 10, 110), innerMat)
      ring.rotation.x = Math.PI / 2
      ring2.rotation.y = Math.PI / 2

      group.add(knot, ring, ring2)

      const resize = () => {
        const ww = host.clientWidth
        const hh = host.clientHeight
        renderer?.setSize(ww, hh)
        camera.aspect = ww / hh
        camera.updateProjectionMatrix()
      }
      const ro = new ResizeObserver(resize)
      ro.observe(host)

      let raf = 0
      const tick = () => {
        group.rotation.y += 0.008
        group.rotation.x += 0.004
        knot.rotation.z -= 0.01
        renderer?.render(scene, camera)
        raf = requestAnimationFrame(tick)
      }
      tick()

      setWebglOk(true)

      return () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        renderer?.dispose()
        knot.geometry.dispose()
        ring.geometry.dispose()
        ring2.geometry.dispose()
        wireMat.dispose()
        innerMat.dispose()
        scene.clear()
        if (renderer?.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
      }
    } catch {
      // WebGL disabled/unavailable (e.g., some sandboxes). Fallback to CSS seal.
      setWebglOk(false)
      if (renderer?.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement)
      return
    }
  }, [])

  return (
    <div
      ref={hostRef}
      className="relative h-16 w-16 overflow-hidden rounded-full border border-vault-cyan/30 bg-white/[0.04] shadow-[0_0_40px_rgba(0,231,255,0.12)]"
      aria-label="Rotating encrypted seal (3D)"
    >
      {!webglOk ? (
        <div className="absolute inset-0 grid place-items-center">
          <div className="absolute inset-0 animate-spin rounded-full bg-[conic-gradient(from_90deg,rgba(0,231,255,0.0),rgba(0,231,255,0.28),rgba(127,231,255,0.0))]" />
          <div className="absolute inset-[6px] rounded-full border border-vault-cyan/25 bg-black/20" />
          <div className="relative font-display text-[10px] tracking-[0.22em] text-vault-cyan/90">SEAL</div>
        </div>
      ) : null}
    </div>
  )
}
