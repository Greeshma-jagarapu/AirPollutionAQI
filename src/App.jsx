import './App.css'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router'
import { Home2 } from './pages/Home2'
import Footer from './components/Footer'
import { Contact } from './pages/Contact'
import About from './pages/About'


function App() {
  
  return (
     <div className='h-full relative'>
       <Navbar />
      
      <div>
      <Routes>
        <Route path='/' element={<Home2 />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
      </Routes>
      </div>
      <Footer />
     </div>
  )
}

export default App
