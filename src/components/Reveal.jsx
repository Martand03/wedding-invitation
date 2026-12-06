import { useEffect, useRef, useState } from 'react'

// Fades a section up the first time it scrolls into view
export default function Reveal({ children, ...props }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <section ref={ref} className={`reveal ${seen ? 'in' : ''}`} {...props}>{children}</section>
}
