import Header from './assets/components/Header'
import Hero from './assets/components/Hero'
import About from './assets/components/About'
import HowWeWork from './assets/components/HowWeWork'
import Services from './assets/components/Services'
import Footer from './assets/components/Footer'
import type { JSX } from 'react'

export default function App(): JSX.Element {
  return (
    <div className="antialiased text-slate-900 bg-white">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Hero />
        <About />
        <HowWeWork />
        <Services />
      </main>
      <Footer />
    </div>
  )
}