import { ConstructoraIntro } from '../components/constructora/ConstructoraIntro'
import { TerminadosSection } from '../components/projects/TerminadosSection'
import { obrasEjecutadas } from '../data/obrasEjecutadas'

export const Constructora = () => {
  return (
    <>
      <ConstructoraIntro />
      <TerminadosSection projects={obrasEjecutadas} className="bg-white" />
    </>
  )
}

export default Constructora
