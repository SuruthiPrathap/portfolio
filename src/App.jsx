import { useCallback, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Learning from './components/Learning'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Preloader from './components/bits/Preloader'
import './App.css'

function App() {
  const [loaded, setLoaded] = useState(false)

  const handleLoaded = useCallback(() => {
    setLoaded(true)
    // Layout is final now, so pinned sections measure correctly
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [])

  return (
    <>
      {!loaded && <Preloader onDone={handleLoaded} />}
      <Navbar />
      <main>
        <Hero ready={loaded} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Learning />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
