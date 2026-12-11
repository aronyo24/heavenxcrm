import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import TrustStrip from './sections/TrustStrip'
import Problem from './sections/Problem'
import Features from './sections/Features'
import Showcase from './sections/Showcase'
import Process from './sections/Process'
import Roles from './sections/Roles'
import Comparison from './sections/Comparison'
import Plans from './sections/Plans'
import Story from './sections/Story'
import Journey from './sections/Journey'
import Security from './sections/Security'
import Faq from './sections/Faq'
import Contact from './sections/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Story />
        <Problem />
        <Features />
        <Journey />
        <Showcase />
        <Process />
        <Roles />
        <Security />
        <Comparison />
        <Plans />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
