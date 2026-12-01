import './ClientsSection.css'

// Los logos se ordenan por el número del archivo (1.png, 2.png, ...).
const logoModules = import.meta.glob('../../assets/clientes/*.png', { eager: true })
const logoNumber = (path) => parseInt(path.match(/(\d+)\.png$/)?.[1] || 0, 10)
const logos = Object.entries(logoModules)
  .sort(([pathA], [pathB]) => logoNumber(pathA) - logoNumber(pathB))
  .map(([, module]) => module.default)

export const ClientsSection = () => (
  <section className="clients-section">
    <div className="clients-section-wrapper">
      <h2 className="clients-section-title">
        Clientes que <span>confían en nosotros</span>
      </h2>
      <div className="clients-grid">
        {logos.map((logo, index) => (
          <div key={logo} className="client-card">
            <img src={logo} alt={`Cliente ${index + 1}`} loading="lazy" decoding="async" />
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default ClientsSection
