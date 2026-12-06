import { config } from '../config'
import { IC } from '../art'

export default function Reception() {
  const r = config.reception
  return (
    <div className="rec">
      <div className="eyebrow">YOU ARE INVITED TO</div>
      <h2>{r.title}</h2>
      <div className="ic2" dangerouslySetInnerHTML={{ __html: IC.glass }} />
      <div className="big">{r.date}</div>
      <p>{r.time}</p>
      <p>{r.venue}</p>
      <div className="dress"><i style={{ background: '#111' }} /><div><span>DRESS CODE</span>{r.dress}</div></div>
    </div>
  )
}
