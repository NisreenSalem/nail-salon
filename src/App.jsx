import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Gallery from './components/Gallery'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Pricing from './components/Pricing'
import Services from './components/Services'

const App = () => {
  return (
  <>
    <Navbar/>
    <Hero/>
    <Services/>
    <Gallery/>
    <About/>
    <Pricing/>
    <Contact />
    <Footer/>
    
  </>
  )
}

export default App
