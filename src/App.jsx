import { useState } from 'react'
import './App.css'
import Hero from './Section/Hero'
import ArchitecturalStatement from './Section/ArchitecturalStatement'
import AchievementsSection from './Section/AchievementsSection'
import ServicesSection from './Section/ServicesSection'
import TestimonialSection from './Section/TestimonialSection'
import ExpertiseSection from './Section/ExpertiseSection'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ClientsPartnershipsSection from './Section/ClientsPartnershipsSection'

function App() {

  return (
    <>
    <Navbar/>
      <Hero/>
      <ArchitecturalStatement/>
      <AchievementsSection/>
      <ClientsPartnershipsSection/>
      <ServicesSection/>
      <ExpertiseSection/>
      <TestimonialSection/>
      <Footer/>
    </>
  )
}

export default App
