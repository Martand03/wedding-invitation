import { useState } from 'react'
import { config } from '../config'
import { burst } from './Petals'

export default function Rsvp() {
  const { groom, bride } = config.couple
  const [form, setForm] = useState({ n: '', a: 'Joyfully accepts', g: 1 })
  const [sent, setSent] = useState(false)
  const accept = form.a === 'Joyfully accepts'
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const message = `RSVP - ${groom} & ${bride}’s wedding\nName: ${form.n}\nReply: ${form.a}${accept ? `\nGuests: ${form.g}` : ''}`
  const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`

  const submit = (e) => { e.preventDefault(); setSent(true); if (accept) burst() }

  return (
    <>
      <div className="eyebrow">KINDLY RESPOND</div>
      <h2>Will you join us?</h2>
      {!sent ? (
        <form onSubmit={submit}>
          <label>Your name<input required value={form.n} onChange={set('n')} autoComplete="name" /></label>
          <label>Will you attend?
            <select value={form.a} onChange={set('a')}><option>Joyfully accepts</option><option>Regretfully declines</option></select>
          </label>
          {accept && <label>Number of guests<input type="number" min="1" max="10" value={form.g} onChange={set('g')} /></label>}
          <button className="btn fill" type="submit">Continue</button>
        </form>
      ) : (
        <div className="thanks" style={{ display: 'block' }}>
          <h3>Thank you!</h3>
          <p className="sm">{accept ? `We’re delighted you’ll be there, ${form.n}! One last step: tap below to send your reply on WhatsApp.` : `We’ll miss you, ${form.n}. Tap below to let us know on WhatsApp.`}</p>
          <a className="btn fill" target="_blank" rel="noopener noreferrer" href={url} style={{ marginTop: 14 }}>Send on WhatsApp</a>
        </div>
      )}
      <footer>{config.footer}</footer>
      <footer>{config.footer1}</footer>
    </>
  )
}
