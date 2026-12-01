import { Hero } from '../components/hero/Hero'
import { AboutSection } from '../components/about/AboutSection'

export const Home = () => {
  return (
    <div className="relative z-10">
      <Hero />
      <AboutSection />
    </div>
  )
}

export default Home
