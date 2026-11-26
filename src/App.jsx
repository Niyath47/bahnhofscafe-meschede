import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import Story from './components/Story.jsx'
import Hermes from './components/Hermes.jsx'
import TooGoodToGo from './components/TooGoodToGo.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Story />
        <Hermes />
        <TooGoodToGo />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
