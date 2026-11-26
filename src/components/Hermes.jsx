import Reveal from './Reveal.jsx'
import FallbackImage, { imagePath } from './FallbackImage.jsx'

export default function Hermes() {
  return (
    <section className="section section--green" id="paketshop">
      <div className="container">
        <div className="section__head">
          <span className="mono">03 / Hermes PaketShop</span>
          <span className="mono">Abholen · Aufgeben · Trinken</span>
        </div>

        <div className="hermes-grid">
          <Reveal>
            <figure className="hermes-visual">
              <FallbackImage
                src={imagePath('cafe-real.webp')}
                alt="Bahnhofscafé Meschede mit Hermes PaketShop an der Tür"
                loading="lazy"
                width="1200"
                height="800"
                style={{ objectPosition: '46% 38%' }}
              />
            </figure>
          </Reveal>

          <Reveal delay={120} className="hermes-copy">
            <span className="eyebrow" style={{ color: 'var(--amber)' }}>
              Mehr als ein Café
            </span>
            <h2 className="section-title">
              Paket abholen.
              <br />
              Kaffee
              <br />
              mitnehmen.
            </h2>
            <p>
              Das Bahnhofscafé ist auch Hermes PaketShop. Wenn dein Paket auf dich wartet, bist du
              hier genau richtig — und holst dir direkt noch etwas zu trinken dazu.
            </p>

            <div className="hermes-facts">
              <div>
                <strong>Hermes</strong>
                <span>PaketShop vor Ort</span>
              </div>
              <div>
                <strong>Direkt am Gleis</strong>
                <span>Le-Puy-Straße 20</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
