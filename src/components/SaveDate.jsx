import { useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { burst } from './Petals'

const MAX = 300
const clamp = (v) => Math.max(0, Math.min(MAX, v))

function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const calc = () => { const s = Math.max(0, target - Date.now()) / 1000 | 0; return [[s / 86400 | 0, 'DAYS'], [s % 86400 / 3600 | 0, 'HRS'], [s % 3600 / 60 | 0, 'MIN'], [s % 60, 'SEC']] }
  const [v, setV] = useState(calc)
  useEffect(() => { const t = setInterval(() => setV(calc()), 1000); return () => clearInterval(t) }, [])
  return v
}

export default function SaveDate() {
  const d = config.date, cal = config.calendar
  const [h, setH] = useState(0)
  const [drag, setDrag] = useState(false)
  const [done, setDone] = useState(false)
  const r = useRef({ sy: 0, moved: false })
  const cd = useCountdown(d.iso)

  const reveal = () => { setH(MAX); if (!done) { setDone(true); burst() } }
  const down = (e) => { r.current = { sy: e.clientY - h, moved: false }; setDrag(true); e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (!drag) return; const nh = clamp(e.clientY - r.current.sy); if (Math.abs(nh - h) > 3) r.current.moved = true; setH(nh) }
  const up = () => { if (!drag) return; setDrag(false); h > MAX * 0.55 ? reveal() : setH(0) }
  const click = () => { if (!r.current.moved && !done) reveal() }

  const gcal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(cal.title)}&dates=${cal.start}/${cal.end}&location=${encodeURIComponent(cal.location)}`

  return (
    <>
      <div className="eyebrow">SAVE THE DATE</div>
      <h2>Pull to Reveal</h2>
      <div className="scr">
        <div className="rod" />
        <div className={`paper ${drag ? 'drag' : ''}`} style={{ '--h': h + 'px' }}>
          <div>
            <div className="day">{d.weekday}</div><div className="num">{d.day}</div>
            <div className="mo">{d.month}</div><div className="sm">{d.year}</div>
            <div className="sm" style={{ marginTop: 8 }}>{d.line}</div>
          </div>
        </div>
        <div className="rod" />
        <button className={`tassel ${done ? 'done' : ''}`} aria-label="Pull the tassel to reveal the date"
          style={drag ? { transform: `translateY(${h * 0.5}px)` } : undefined}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={click}>
          <i /><b /><s />
        </button>
      </div>
      <div className="pill">{d.seeYou}</div>
      <div className="cd">{cd.map(([n, l]) => <div key={l}>{n}<small>{l}</small></div>)}</div>
      <a className="btn" target="_blank" rel="noopener noreferrer" href={gcal}>Add to calendar</a>
    </>
  )
}
