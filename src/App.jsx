import { BrowserRouter, Routes, Route } from 'react-router-dom' // Importamos los componentes de navegación y las vistas
import Nav from './components/nav'
import Home from './views/Home'
import About from './views/About'
import Contact from './views/Contact'


export default function App() { 

  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}


