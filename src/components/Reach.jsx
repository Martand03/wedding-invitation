import { useState } from 'react'
import { config } from '../config'

export default function Reach() {
  const v = config.venue
  const [copied, setCopied] = useState(false)
  const text = `${v.name}, ${v.address}`
  const copy = async () => {
    try { await navigator.clipboard.writeText(text) }
    catch { const a = document.createElement('textarea'); a.value = text; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove() }
    setCopied(true); setTimeout(() => setCopied(false), 1800)
  }
  return (
    <>
      <div className="eyebrow">LOCATION</div>
      <h2>How to Reach</h2>
      <div className="map">
        <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="400" height="210" fill="#f6dcd0" />
          <ellipse cx="250" cy="95" rx="78" ry="46" fill="#cfd9ec" />
          <path d="M60 0 L120 210" stroke="#fff" strokeWidth="10" fill="none" />
          <path d="M0 150 C120 120 260 190 400 120" stroke="#fff" strokeWidth="8" fill="none" />
          <path className="route" d="M40 170 C110 120 190 160 250 105 S320 70 330 78" stroke="#7a1236" strokeWidth="3" fill="none" />
          <path d="M330 40 a14 14 0 1 1 .1 0 L330 78 Z" fill="#7a1236" /><circle cx="330" cy="54" r="5" fill="#fff" />
        </svg>
        <div className="tag"><b>{v.name}</b>{v.address.split(',')[0]}</div>
      </div>
      <h3 style={{ fontSize: 22, marginTop: 22 }}>{v.name}</h3>
      <p className="sm">{v.address}</p>
      <div className="acts">
        <a className="btn fill" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapsQuery)}`}>Get directions</a>
        <button className="btn" onClick={copy}>{copied ? 'Copied' : 'Copy address'}</button>
      </div>
    </>
  )
}
