import React from 'react'
import NavBar from '../Componenet/NavBar'
import Hero from '../Componenet/Hero'
import About from '../Componenet/About'
import Service from '../Componenet/Servise'
import Footer from '../Componenet/Footer'

export default function Home() {
  return (
    <div>
      <NavBar/>
      <Hero/>
      <About/>
      <Service/>
      <Footer/>
    </div>
  )
}
