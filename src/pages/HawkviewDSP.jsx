import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hawkview from '../components/Hawkview'
import FeaturesSection from '../components/FeaturesSection'
import SupplyPartners from '../components/SupplyPartners'
import PremiumFeatures from '../components/PremiumFeatures'

const HawkviewDSP = () => {
  return (
    <>
    <div id='hawkview-dsp'>
      <Navbar/>
      <Hawkview/>
      <FeaturesSection/>
      <SupplyPartners/>
      <PremiumFeatures/>
      
      <Footer/>

    </div>
  </>
  )
}

export default HawkviewDSP