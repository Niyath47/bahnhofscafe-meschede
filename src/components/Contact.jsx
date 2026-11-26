import Reveal from './Reveal.jsx'
import { ArrowUpRight, MapPin } from 'lucide-react'

const MAPS_SEARCH =
  'https://www.google.com/maps/search/?api=1&query=Bahnhofscafe+Meschede%2C+Le-Puy-Stra%C3%9Fe+20%2C+59872+Meschede'
const MAPS_DIRECTIONS =
  'https://www.google.com/maps/dir/?api=1&destination=Bahnhofscafe+Meschede%2C+Le-Puy-Stra%C3%9Fe+20%2C+59872+Meschede'
const OSM_EMBED =
  'https://www.openstreetmap.org/export/embed.html?bbox=8.2695%2C51.3445%2C8.2895%2C51.3545&layer=mapnik&marker=51.3495%2C8.2795'

export default function Contact() {
  return (
    <section className="section section--ink" id="kontakt">
      <div className="container">
        <div className="section__head">
          <span className="mono">05 / Find uns</span>
          <span className="mono">Bahnhof Meschede · NRW</span>
        </div>

        <div className="contact-grid">
          <Reveal className="contact-info">
            <span className="eyebrow" style={{ color: 'var(--amber)' }}>
              Vor Ort
            </span>
            <h2 className="section-title">
              Direkt am
              <br />
              Bahnhof.
            </h2>

            <address className="contact-address">
              Le-Puy-Straße 20
              <span>59872 Meschede</span>
            </address>

            <p>
              Komm vorbei, wenn der Zug fährt — oder auch einfach so. Wir freuen uns auf dich.
            </p>

            <div className="contact-actions">
              <a className="btn btn--amber" href={MAPS_DIRECTIONS} target="_blank" rel="noreferrer">
                Route planen <ArrowUpRight size={16} />
              </a>
              <a className="btn btn--ghost" href={MAPS_SEARCH} target="_blank" rel="noreferrer">
                Google Maps <MapPin size={15} />
              </a>
            </div>

            <p className="contact-note">
              Öffnungszeiten und direkte Kontaktdaten bitte vor Ort erfragen.
            </p>
          </Reveal>

          <Reveal delay={120} className="map-frame">
            <iframe
              src={OSM_EMBED}
              title="Karte: Bahnhofscafé Meschede, Le-Puy-Straße 20"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="map-frame__label">Sie sind hier</span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
