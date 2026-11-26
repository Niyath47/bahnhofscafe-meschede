import Reveal from './Reveal.jsx'

const ITEMS = [
  {
    name: 'Kaffee & Tee',
    desc: 'Der Klassiker für den Weg zur Arbeit — heiß, schnell und genau richtig.',
  },
  {
    name: 'Trendgetränke',
    desc: 'Wenn es mal etwas anderes als der übliche Kaffee sein soll.',
  },
  {
    name: 'Belegte Brötchen',
    desc: 'Herzhaft belegt, frisch und perfekt für zwischendurch.',
  },
  {
    name: 'Süße Teilchen',
    desc: 'Kuchen, Croissants und kleine Versuchungen aus der Theke.',
  },
  {
    name: 'Warme Snacks',
    desc: 'Für alle, bei denen ein Kaffee allein nicht reicht.',
  },
  {
    name: 'Alles to go',
    desc: 'Nimm dir mit, was du brauchst — der nächste Zug wartet nicht.',
  },
]

export default function Menu() {
  return (
    <section className="section section--paper" id="angebot">
      <div className="container">
        <div className="section__head">
          <span className="mono">01 / Das Angebot</span>
          <span className="mono">Täglich frisch · zum Mitnehmen</span>
        </div>

        <div className="menu-layout">
          <Reveal className="menu-aside">
            <h2 className="section-title">
              Auf die
              <br />
              Schnelle.
              <br />
              <span style={{ color: 'var(--brick)' }}>Auf die Güte.</span>
            </h2>
            <p className="section-lead">
              Kleines Café, große Auswahl. Hier gibt es schnelle Snacks für unterwegs — vom
              Espresso bis zum warmen Snack.
            </p>
            <p className="menu-aside__note">
              Das Angebot kann täglich wechseln. Was heute in der Theke liegt, steht direkt vor Ort
              an der Tafel.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="board">
              <div className="board__top">
                <strong>Anzeige · Was es bei uns gibt</strong>
                <strong aria-hidden="true">✳</strong>
              </div>

              {ITEMS.map((item, index) => (
                <div className="board__row" key={item.name}>
                  <span className="board__id">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <span className="board__name">{item.name}</span>
                    <p className="board__desc">{item.desc}</p>
                  </div>
                  <span className="board__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              ))}

              <div className="board__foot">
                <b>●</b> Alles auch zum Mitnehmen
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
