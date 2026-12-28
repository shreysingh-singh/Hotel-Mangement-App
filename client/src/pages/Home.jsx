import React from 'react'
import HeroSection from '../components/HeroSection'
import FeatureDestination from '../components/FeatureDestination'
import ExclusiveOffers from '../components/ExclusiveOffers'
import Testiminoal from '../components/Testiminoal'
import NewsLetter from '../components/NewsLetter'
import Footer from '../components/Footer'

function Home() {
  return (
    <>
      <HeroSection />
      <FeatureDestination />
      <ExclusiveOffers />
      <Testiminoal />
      <NewsLetter />
      <Footer />
    </>
  )
}

export default Home
