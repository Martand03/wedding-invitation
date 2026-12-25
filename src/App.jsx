import { useEffect, useRef, useState } from 'react'
import { config } from './config'
import Petals from './components/Petals'
import Music from './components/Music'
import Cover from './components/Cover'
import Reveal from './components/Reveal'
import Hero from './components/Hero'
import SaveDate from './components/SaveDate'
import Festivities from './components/Festivities'
import Story from './components/Story'
import Reception from './components/Reception'
import Reach from './components/Reach'
import Rsvp from './components/Rsvp'

export default function App() {
  const [opened, setOpened] = useState(false)
  const music = useRef(null)

  // Lock scrolling while the book cover is showing
  useEffect(() => { document.body.style.overflow = opened ? '' : 'hidden' }, [opened])

  return (
    <>
      <Petals />
      <Music ref={music} file={config.musicFile} />
      <Cover onOpen={() => { music.current?.start(); setOpened(true) }} />
      <main>
        <Hero />
        <Reveal id="date"><SaveDate /></Reveal>
        <Reveal id="fest"><Festivities /></Reveal>
        <Reveal id="story"><Story /></Reveal>
        {/* <Reveal id="recep"><Reception /></Reveal> */}
        <Reveal id="reach"><Reach /></Reveal>
        <Reveal id="rsvp"><Rsvp /></Reveal>
      </main>
    </>
  )
}
