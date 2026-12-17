import { Hero } from '../components/hero/Hero'
import { AboutSection } from '../components/about/AboutSection'
import { ClientsSection } from '../components/about/ClientsSection'
import { FeaturedProjects } from '../components/projects/FeaturedProjects'

export const Home = () => {
  return (
    <div className="relative z-10">
      <Hero />
      <AboutSection />
      <FeaturedProjects />
      <ClientsSection />
    </div>
  )
}

export default Home
