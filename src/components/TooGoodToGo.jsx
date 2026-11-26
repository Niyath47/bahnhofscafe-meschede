import Reveal from './Reveal.jsx'
import { ArrowUpRight } from 'lucide-react'

const TGT_URL =
  'https://www.toogoodtogo.com/de/find/meschede/bahnhofscafemeschede/bakedgoods/uberraschungstute-238344249656084128'

export default function TooGoodToGo() {
  return (
    <section className="section section--paper">
      <div className="container">
        <div className="section__head">
          <span className="mono">04 / Too Good To Go</span>
          <span className="mono">Weniger Abfall · mehr Geschmack</span>
        </div>

        <div className="tgt-grid">
          <Reveal className="tgt-detail">
            <span className="eyebrow">Für ein gutes Gefühl</span>
            <h2 className="section-title">
              Gut, was
              <br />
              übrig bleibt.
            </h2>
            <p>
              Am Ende des Tages wird aus übrig gebliebenem Backwerk eine Überraschungstüte. Du
              rettest, was schon da ist — und zahlst deutlich weniger dafür.
            </p>

            <div className="tgt-rows">
              <div>
                <span>Produkt</span>
                <span>Bakery-Überraschungstüte</span>
              </div>
              <div>
                <span>Originalwert</span>
                <span>12 €</span>
              </div>
              <div>
                <span>Dein Preis</span>
                <span>4 €</span>
              </div>
            </div>

            <a
              className="btn btn--dark"
              href={TGT_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: '1.8rem' }}
            >
              Zur Überraschungstüte <ArrowUpRight size={16} />
            </a>
          </Reveal>

          <Reveal delay={120} className="tgt-card">
            <div className="tgt-score">
              4,2<sup>★</sup>
            </div>
            <div>
              <span className="mono" style={{ color: 'var(--brick)' }}>
                Bewertung auf Too Good To Go
              </span>
              <p>
                Gäste, die schon eine Tüte gerettet haben, bewerten das Angebot mit 4,2 Sternen.
                Ein kleiner Schritt, der merkbar ist.
              </p>
              <a
                className="btn btn--amber"
                href={TGT_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Tüte sichern <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
