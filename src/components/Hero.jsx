import { config } from "../config";

export default function Hero() {
  const c = config.couple;
  return (
    <section className="hero">
      <div className="arch">
        <div className="logo">ॐ</div>
        <div className="eyebrow">TOGETHER WITH THEIR FAMILIES</div>
        <h1 className="names">{c.bride}</h1>
        <p className="sm">
          Daughter of <b>{c.brideParents}</b>
        </p>
        <div className="amp">&amp;</div>
        <h1 className="names">{c.groom}</h1>
        <p className="sm">
          Son of <b>{c.groomParents}</b>
        </p>
        <p className="sm" style={{ marginTop: 18 }}>
          {c.intro}
        </p>
      </div>
      <div className="scrollhint">SCROLL</div>
    </section>
  );
}
