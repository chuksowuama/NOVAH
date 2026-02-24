import { useState } from 'react'
import HomePage from './Webpages/HomePage'
import Navigation from './Component/Navigation'
import HeroSection from './Component/HeroSection'
import Footer from './Component/Footer'

function App() {
  return (
    <>
     <Navigation/>
      <HeroSection/>
      <HomePage/>
      <Footer/>
    </>
  )
}

export default App
