import Reveal from './Reveal.jsx'
import { imagePath } from './FallbackImage.jsx'

export default function Story() {
  return (
    <section className="section section--paper" id="ueber-uns" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="section__head">
          <span className="mono">02 / Neu eröffnet</span>
          <span className="mono">Lara-Sofia Bernert · Esther Zadach</span>
        </div>

        <div className="story-grid">
          <Reveal className="story-copy">
            <span className="eyebrow">Ein neuer Anfang</span>
            <h2 className="section-title">
              Ein Ort,
              <br />
              der wieder
              <br />
              ankommt.
            </h2>
            <p>
              Nach langer Leerstandszeit hat der Bahnhof Meschede wieder einen Ort zum Verweilen.
              Lara-Sofia Bernert und Esther Zadach haben das Bahnhofscafé neu eröffnet — mit
              Kaffee, Snacks und einem offenen Ohr für alle, die vorbeikommen.
            </p>
            <blockquote className="story-quote">
              „Ein langer Leerstand ist damit beendet.“
              <cite>Westfalenpost · 15. Mai 2026</cite>
            </blockquote>
          </Reveal>

          <Reveal delay={120} className="story-visual">
            <figure style={{ margin: 0 }}>
              <img
                src={imagePath('team-press.jpg')}
                alt="Lara-Sofia Bernert und Esther Zadach im neuen Bahnhofscafé Meschede"
                loading="lazy"
                width="1200"
                height="800"
              />
              <figcaption>Foto: © WP | Ilka Trudewind</figcaption>
            </figure>
            <div className="stamp" aria-hidden="true">
              Neu
              <br />
              eröffnet
              <br />
              Mai 2026
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
