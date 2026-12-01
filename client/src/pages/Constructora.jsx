import { TerminadosSection } from '../components/projects/TerminadosSection'
import { obrasEjecutadas } from '../data/obrasEjecutadas'

export const Constructora = () => {
  return <TerminadosSection projects={obrasEjecutadas} />
}

export default Constructora
