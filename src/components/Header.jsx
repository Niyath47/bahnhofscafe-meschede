import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Bahnhofscafe+Meschede%2C+Le-Puy-Stra%C3%9Fe+20%2C+59872+Meschede'

const NAV = [
  { label: 'Angebot', href: '#angebot' },
  { label: 'Über uns', href: '#ueber-uns' },
  { label: 'Paketshop', href: '#paketshop' },
  { label: 'Kontakt', href: '#kontakt' },
]

function useBerlinClock() {
  const [time, setTime] = useState(() => formatTime())

  useEffect(() => {
    const timer = window.setInterval(() => setTime(formatTime()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  return time
}

function formatTime() {
  return new Intl.DateTimeFormat('de-DE', {
    timeZone: 'Europe/Berlin',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date())
}

export default function Header() {
  const time = useBerlinClock()
  const [open, setOpen] = useState(false)

  return (
    <>
      <div className="statusbar">
        <div className="container statusbar__inner mono">
          <span>Bahnhof Meschede · Le-Puy-Str. 20</span>
          <span>
            <span aria-hidden="true" style={{ color: 'var(--amber)' }}>
              ●{' '}
            </span>
            Meschede {time} Uhr · Neu eröffnet im Mai 2026
          </span>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#top">
            <span className="brand__mark" aria-hidden="true">
              B
            </span>
            <span className="brand__text">
              Bahnhofscafé
              <small>Meschede</small>
            </span>
          </a>

          <button
            className="nav-toggle"
            type="button"
            aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Hauptnavigation">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a
              className="btn btn--dark"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Route planen <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
