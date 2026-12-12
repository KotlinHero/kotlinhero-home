import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

function App() {
  return (
    <>
      <a
        className="fixed top-3 left-3 z-[100] -translate-y-[160%] bg-ink px-[0.85rem] py-2 font-mono text-meta text-paper transition-transform focus-visible:translate-y-0"
        href="#main"
      >
        跳到主要内容
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
