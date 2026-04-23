import './App.css'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import Products from './sections/Products'
import Story from './sections/Story'
import Science from './sections/Science'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="w-full min-h-screen">
      <Navbar />
      <Hero />
      <Story />
      <Products />
      <Science />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
