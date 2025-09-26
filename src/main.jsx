import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Components/Navbar.jsx'
import { Hero } from './Components/Hero/Hero.jsx'
import { Program } from './Components/Programs/Program.jsx'
import { Title } from './Components/Title/Title.jsx'
import About from './Components/About/About.jsx'
import Campus from './Components/Campus/Campus.jsx'
import Contact from './Components/ContactUs/Contact.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar /><Hero />
  
    <Program />
    <About/>
    <Campus/>
    <Contact/>
    
  </StrictMode>,
)
