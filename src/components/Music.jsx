import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

const NOTES = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33] // C D E G A C D (Bhoopali-style)

// Starts on the first tap (browsers block sound before that). Plays your MP3 if `file` is set,
// otherwise a soft synthesised melody. Pauses when the tab is hidden.
const Music = forwardRef(function Music({ file }, ref) {
  const [shown, setShown] = useState(false)
  const [on, setOn] = useState(true)
  const R = useRef({ on: true })

  const synth = () => {
    const AC = new (window.AudioContext || window.webkitAudioContext)()
    const master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination)
    const dl = AC.createDelay(), fb = AC.createGain(), wet = AC.createGain()
    dl.delayTime.value = 0.45; fb.gain.value = 0.4; wet.gain.value = 0.5
    dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(master)
    ;[[65.41, 0.07], [130.81, 0.08], [196, 0.05]].forEach(([f, g]) => { const o = AC.createOscillator(), v = AC.createGain(); o.frequency.value = f; v.gain.value = g; o.connect(v); v.connect(master); o.start() })
    let idx = 2
    const note = () => {
      if (R.current.stop) return
      if (AC.state !== 'running') { setTimeout(note, 800); return }
      idx = Math.max(0, Math.min(6, idx + [-2, -1, -1, 0, 1, 1, 2][(Math.random() * 7) | 0]))
      const t = AC.currentTime, o = AC.createOscillator(), v = AC.createGain()
      o.type = 'triangle'; o.frequency.value = NOTES[idx]
      v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(0.16, t + 0.06); v.gain.exponentialRampToValueAtTime(0.001, t + 2.2)
      o.connect(v); v.connect(master); v.connect(dl); o.start(t); o.stop(t + 2.4)
      setTimeout(note, 650 + Math.random() * 900)
    }
    note()
    R.current.set = (yes) => { master.gain.cancelScheduledValues(AC.currentTime); master.gain.linearRampToValueAtTime(yes ? 0.55 : 0, AC.currentTime + (yes ? 2.5 : 0.4)); if (yes && AC.state === 'suspended') AC.resume() }
    R.current.pause = () => AC.suspend()
    R.current.resume = () => AC.resume()
    R.current.set(true)
  }

  const audio = () => {
    const a = new Audio(file); a.loop = true; a.volume = 0.6; a.play().catch(() => {})
    R.current.set = (yes) => (yes ? a.play().catch(() => {}) : a.pause())
    R.current.pause = () => a.pause()
    R.current.resume = () => a.play().catch(() => {})
  }

  useImperativeHandle(ref, () => ({
    start() { if (R.current.started) return; R.current.started = true; try { file ? audio() : synth(); setShown(true) } catch { /* no audio support */ } },
  }))

  useEffect(() => {
    const vis = () => { if (!R.current.started) return; document.hidden ? R.current.pause() : R.current.on && R.current.resume() }
    document.addEventListener('visibilitychange', vis)
    return () => { document.removeEventListener('visibilitychange', vis); R.current.stop = true }
  }, [])

  const toggle = () => { const n = !on; setOn(n); R.current.on = n; R.current.set(n) }
  return <button className={`mus ${shown ? 'show' : ''} ${on ? '' : 'off'}`} onClick={toggle} aria-label={on ? 'Turn music off' : 'Turn music on'}>♪</button>
})
export default Music
