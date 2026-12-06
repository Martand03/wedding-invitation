import { Children, cloneElement, useCallback, useEffect, useRef, useState } from 'react'

// Swipeable, snap-scrolling carousel. The card nearest the centre gets class "on".
export default function Rail({ children }) {
  const ref = useRef(null)
  const [on, setOn] = useState(0)
  const items = Children.toArray(children)

  const update = useCallback(() => {
    const el = ref.current; if (!el) return
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0, bd = Infinity
    ;[...el.children].forEach((c, i) => { const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = i } })
    setOn(best)
  }, [])
  useEffect(() => { update(); const t = setTimeout(update, 300); return () => clearTimeout(t) }, [update])

  const goTo = (i) => { const c = ref.current.children[i]; ref.current.scrollTo({ left: c.offsetLeft + c.offsetWidth / 2 - ref.current.clientWidth / 2, behavior: 'smooth' }) }

  return (
    <>
      <div className="rail" ref={ref} onScroll={() => requestAnimationFrame(update)}>
        {items.map((ch, i) => cloneElement(ch, { className: `${ch.props.className} ${i === on ? 'on' : ''}` }))}
      </div>
      <div className="dots">{items.map((_, i) => <b key={i} className={i === on ? 'on' : ''} onClick={() => goTo(i)} />)}</div>
    </>
  )
}
