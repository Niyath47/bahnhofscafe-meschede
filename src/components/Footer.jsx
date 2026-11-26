const MAPS =
  'https://www.google.com/maps/search/?api=1&query=Bahnhofscafe+Meschede%2C+Le-Puy-Stra%C3%9Fe+20%2C+59872+Meschede'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="brand__text">
              Bahnhofscafé
              <small>Meschede</small>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h3>Besuch</h3>
              <p>
                Le-Puy-Straße 20
                <br />
                59872 Meschede
              </p>
              <a href={MAPS} target="_blank" rel="noreferrer">
                Route planen ↗
              </a>
            </div>

            <div className="footer-col">
              <h3>Entdecken</h3>
              <a href="#angebot">Angebot</a>
              <a href="#ueber-uns">Über uns</a>
              <a href="#paketshop">Paketshop</a>
              <a href="#kontakt">Kontakt</a>
            </div>

            <div className="footer-col">
              <h3>Rechtliches</h3>
              <a href="#impressum">Impressum</a>
              <a href="#datenschutz">Datenschutz</a>
              <p style={{ maxWidth: '16rem', fontSize: '0.78rem', marginTop: '0.8rem' }}>
                Verantwortlich: Bahnhofscafé Meschede. Weitere Pflichtangaben auf Anfrage.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom" id="impressum">
          <span>© 2026 Bahnhofscafé Meschede</span>
          <span id="datenschutz">
            Bilder: Sauerland.com · Westfalenpost (Ilka Trudewind)
          </span>
          <span>Mit Liebe am Bahnhof gemacht</span>
        </div>
      </div>
    </footer>
  )
}
