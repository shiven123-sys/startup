import './App.css'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { WhatsAppButton } from './components/WhatsAppButton'
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'

function App() {
  return (
    <div className="appRoot">
      <Navbar />
      <Home />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App

