import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../components/sections/Hero'
import { About } from '../components/sections/About'
import { Projects } from '../components/sections/Projects'
import { Skills } from '../components/sections/Skills'
import { Achievements } from '../components/sections/Achievements'
import { Certifications } from '../components/sections/Certifications'
import { Education } from '../components/sections/Education'
import { Contact } from '../components/sections/Contact'

export function Home({ onOpenResume }: { onOpenResume: () => void }) {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '')
      const el = document.getElementById(targetId)
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80)
      }
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [hash])

  return (
    <main>
      <Hero onOpenResume={onOpenResume} />
      <About />
      <Projects />
      <Skills />
      <Achievements />
      <Certifications />
      <Education />
      <Contact />
    </main>
  )
}
