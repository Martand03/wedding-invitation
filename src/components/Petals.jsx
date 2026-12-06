import { useEffect, useRef } from 'react'

// Call burst() anywhere to throw confetti + petals
export const burst = () => window.dispatchEvent(new Event('invite:burst'))

const PETAL = ['#f4a6bb', '#f7c6d3', '#e8788f', '#fbd9e2']
const CONFETTI = ['#c9a24b', '#8b1e3f', '#f4a6bb', '#ffffff']
const pick = (a) => a[(Math.random() * a.length) | 0]

export default function Petals() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d')
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
    let W, H, n = 0, raf, P = []
    const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    const petal = (b, x, y) => P.push({
      x: x ?? Math.random() * W, y: y ?? -10,
      vx: b ? (Math.random() - 0.5) * 9 : (Math.random() - 0.5) * 0.6,
      vy: b ? -Math.random() * 8 - 2 : Math.random() * 0.8 + 0.5,
      r: b ? 3 + Math.random() * 3 : 5 + Math.random() * 5,
      c: b && Math.random() < 0.5 ? pick(CONFETTI) : pick(PETAL),
      a: Math.random() * 6, va: (Math.random() - 0.5) * 0.2, b, l: b ? 140 : 1e4,
    })
    const tick = () => {
      cx.clearRect(0, 0, W, H)
      if (!reduce && ++n % 22 === 0 && P.length < 40) petal(false)
      for (let i = P.length - 1; i >= 0; i--) {
        const p = P[i]
        p.x += p.vx + Math.sin(p.a) * 0.4; p.y += p.vy; p.a += p.va
        if (p.b) { p.vy += 0.22; p.vx *= 0.98; p.l-- }
        if (p.y > H + 20 || p.l < 0) { P.splice(i, 1); continue }
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a)
        cx.globalAlpha = p.b ? Math.min(1, p.l / 40) : 0.65; cx.fillStyle = p.c
        if (p.b) cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r)
        else { cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * 0.6, 0, 0, 6.3); cx.fill() }
        cx.restore()
      }
      raf = requestAnimationFrame(tick)
    }
    const onBurst = () => { if (!reduce) for (let i = 0; i < 90; i++) petal(true, W / 2 + (Math.random() - 0.5) * 140, H * 0.55) }
    size(); tick()
    addEventListener('resize', size); addEventListener('invite:burst', onBurst)
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); removeEventListener('invite:burst', onBurst) }
  }, [])
  return <canvas id="fx" ref={ref} aria-hidden="true" />
}
