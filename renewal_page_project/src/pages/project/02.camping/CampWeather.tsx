import { useEffect, useRef } from 'react'

export default function CampWeather({ snow, paused }: { snow: boolean; paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0)
  useEffect(() => {
    const element = canvas.current!
    const ctx = element.getContext('2d')
    if (!ctx) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const particles = Array.from({ length: 150 }, () => ({
      x: Math.random(), y: Math.random(), phase: Math.random() * 6.28, size: .45 + Math.random() ** 2 * 2
    }))
    let frame = 0
    let previous = 0
    let w = 0, h = 0
    const draw = (now: number) => {
      if (document.hidden) return
      if (!paused && !motion.matches) frame = requestAnimationFrame(draw)
      if (previous && now - previous < 32) return
      if (previous) elapsed.current += Math.min(50, now - previous) / 1000
      previous = now
      const t = elapsed.current
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#fff'
      const dot = (x: number, y: number, r: number, alpha: number) => {
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
      for (const [i, p] of particles.entries()) {
        dot(p.x * w, p.y * h * .32, p.size * .54, .52 + .46 * Math.sin(t * p.size + p.phase))
        if (snow && i < w / 10 + 22) {
          dot(p.x * w + 17 * Math.sin(p.phase + t * .6), (p.y * h + t * (14 + p.size * 12)) % h, p.size, .26 + p.size * .21)
        }
      }
      const pass = (t + 9) % 13
      if (pass < 1.6) {
        const x = w * (.74 - pass * .24)
        const y = h * (.04 + pass * .13)
        const streak = ctx.createLinearGradient(x, y, x + 100, y - 48)
        streak.addColorStop(0, 'white')
        streak.addColorStop(1, 'transparent')
        ctx.globalAlpha = Math.sin(pass * Math.PI / 1.6)
        ctx.strokeStyle = streak
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(x + 100, y - 48)
        ctx.stroke()
      }
    }
    const restart = () => {
      cancelAnimationFrame(frame)
      previous = 0
      w = element.clientWidth
      h = element.clientHeight
      const ratio = Math.min(1.5, devicePixelRatio)
      element.width = w * ratio
      element.height = h * ratio
      ctx.scale(ratio, ratio)
      draw(performance.now())
    }
    const resize = new ResizeObserver(restart)
    resize.observe(element)
    motion.addEventListener('change', restart)
    document.addEventListener('visibilitychange', restart)
    return () => {
      resize.disconnect()
      motion.removeEventListener('change', restart)
      document.removeEventListener('visibilitychange', restart)
      cancelAnimationFrame(frame)
    }
  }, [snow, paused])
  return <canvas ref={canvas} aria-hidden="true" />
}
