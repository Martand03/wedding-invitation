import { config } from '../config'
import Rail from './Rail'

export default function Story() {
  return (
    <>
      <div className="eyebrow">MOMENTS</div>
      <h2>Our Story</h2>
      <Rail>
        {config.story.map((s) => (
          <div key={s.caption} className="arc" style={{ background: s.fallback }}>
            {s.photo && <img src={s.photo} alt={s.caption} loading="lazy" />}
            <em>{s.caption}</em>
          </div>
        ))}
      </Rail>
      <div className="swipe">‹› SWIPE TO SEE MORE</div>
    </>
  )
}
