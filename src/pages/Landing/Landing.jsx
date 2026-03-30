import Navbar from '../../components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'

function Landing() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <Hero />
      <Features />
    </div>
  )
}

export default Landing
