import { useState } from 'react'
import { burst } from './Petals'

export default function Cover({ onOpen }) {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)
  const go = () => {
    if (open) return
    setOpen(true); burst(); onOpen()
    setTimeout(() => setGone(true), 1300)
  }
  return (
    <div id="cover" className={gone ? 'gone' : ''}>
      <div className="bookwrap">
        <button className={`book ${open ? 'open' : ''}`} onClick={go} aria-label="Open the wedding invitation">
          <div className="page">Welcome</div>
          <div className="front"><div className="logo">ॐ</div><h1>SHUBH VIVAAH</h1><small>A WEDDING INVITATION</small></div>
        </button>
        <div className="tap"><div className="dot" />Tap the book to open</div>
      </div>
    </div>
  )
}
