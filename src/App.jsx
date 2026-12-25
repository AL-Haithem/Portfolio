import { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from "react-router";

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills/Skills'
import Works from './components/Works'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorGlow from './components/ui/CursorGlow'
import AuthModal from './components/AuthModal'
import NotFound from './NotFound.jsx'
import SeAdmin from './SeAdmin.jsx'

function AppShell() {
  const [authOpen, setAuthOpen] = useState(false)
  const location = useLocation()
  const isSeAdmin = location.pathname === '/se'

  return (
    <>
      {!isSeAdmin && <CursorGlow />}

      <Routes>

        <Route path="/" element={
          <main id="home">
            <Navbar />
            <Hero />
            <Works onOpenAuth={() => setAuthOpen(true)} />
            <Skills />
            <About />
            <Journey />
            <Contact />
          </main>
        }/>

        <Route path="/se" element={<SeAdmin />} />
        <Route path="*" element={<NotFound />} />  

      </Routes>

      {!isSeAdmin && (
        <>
          <Footer />
          <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
        </>
      )}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}