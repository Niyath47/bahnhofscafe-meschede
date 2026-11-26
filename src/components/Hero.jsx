import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import FallbackImage, { imagePath } from './FallbackImage.jsx'

const TICKER_ITEMS = [
  'Kaffee & Tee',
  'Trendgetränke',
  'Belegte Brötchen',
  'Süße Teilchen',
  'Warme Snacks',
  'Hermes PaketShop',
  'Too Good To Go',
]

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const rise = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.span className="eyebrow hero__eyebrow" {...rise(0.05)}>
            Neu am Bahnhof · seit Mai 2026
          </motion.span>

          <motion.h1 {...rise(0.12)}>
            Zwischen
            <br />
            <em>Zug</em> und Ziel.
          </motion.h1>

          <motion.p className="hero__lead" {...rise(0.2)}>
            Ein kleiner Ort mit großem Angebot: Kaffee, frische Snacks und Pakete — direkt am
            Bahnhof Meschede. Neu eröffnet, mitten im Alltag.
          </motion.p>

          <motion.div className="hero__actions" {...rise(0.28)}>
            <a className="btn btn--amber" href="#angebot">
              Was es gibt <ArrowDownRight size={16} />
            </a>
            <a className="btn btn--ghost" href="#kontakt">
              So findest du uns <ArrowUpRight size={16} />
            </a>
          </motion.div>

          <motion.div className="hero__meta" {...rise(0.36)}>
            <div>
              <strong>Kaffee</strong>
              <span>Frisch &amp; schnell</span>
            </div>
            <div>
              <strong>Snacks</strong>
              <span>Für unterwegs</span>
            </div>
            <div>
              <strong>Pakete</strong>
              <span>Hermes Shop</span>
            </div>
          </motion.div>
        </div>

        <motion.div className="hero__visual" {...rise(0.2)}>
          <figure className="hero__frame">
            <FallbackImage
              src={imagePath('sign.jpg')}
              alt="Leuchtschild und Eingang des Bahnhofscafés Meschede mit Hermes PaketShop"
              width="960"
              height="1280"
              style={{ objectPosition: 'center 42%' }}
            />
            <figcaption>Le-Puy-Straße 20 · Meschede</figcaption>
          </figure>
          <div className="hero__plate" aria-hidden="true">
            <span>01</span>
            Nächster Halt: Kaffee
          </div>
        </motion.div>
      </div>

      <div className="ticker" aria-label="Unser Angebot im Überblick">
        <div className="ticker__track">
          {[0, 1].map((copy) => (
            <span key={copy} aria-hidden={copy === 1}>
              {TICKER_ITEMS.map((item) => (
                <span key={item}>
                  {item} <i>✳</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
