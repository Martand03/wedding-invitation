import { config } from '../config'
import { IC, SC } from '../art'
import Rail from './Rail'

export default function Festivities() {
  return (
    <>
      <div className="eyebrow">SWIPE THROUGH THE CELEBRATIONS</div>
      <h2>Wedding Festivities</h2>
      <Rail>
        {config.events.map((e) => (
          <article key={e.name} className="ev">
            <div className="top" style={{ '--g': e.gradient }}>
              <svg className="sc" viewBox="0 0 250 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SC[e.scene] }} />
              <div className="ic" dangerouslySetInnerHTML={{ __html: IC[e.icon] }} />
            </div>
            <div className="bd">
              <div className="when">{e.when}</div>
              <h3>{e.name}</h3>
              <div className="where">{e.where}</div>
              {/* <div className="dress"><i style={{ background: e.swatch }} /><div><span>DRESS CODE</span>{e.dress}</div></div> */}
            </div>
          </article>
        ))}
      </Rail>
      <div className="swipe">‹› SWIPE TO SEE EVERY FUNCTION</div>
    </>
  )
}
