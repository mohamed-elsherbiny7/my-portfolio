import { MotionConfig } from 'framer-motion'
import './App.css'
import Footer from './components/layout/Footer'
import Navbar from './components/layout/Navbar'
import ThemeProvider from './components/layout/ThemeProvider'
import About from './components/sections/About'
import Contact from './components/sections/Contact'
import Education from './components/sections/Education'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Skills from './components/sections/Skills'
import Work from './components/sections/Work'
import BackToHero from './components/ui/BackToHero'
import { motionEase } from './components/motion/constants'

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user" transition={{ ease: motionEase }}>
        <div className="site-shell">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Work />
            <Experience />
            <Skills />
            <Education />
            <Contact />
          </main>
          <Footer />
          <BackToHero />
        </div>
      </MotionConfig>
    </ThemeProvider>
  )
}
