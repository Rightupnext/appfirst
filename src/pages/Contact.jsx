import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
// import ContactHero from '../components/ContactHero'
import ContactSection from '../components/ContactSection'
import OfficeLocations from '../components/OfficeLocations'

const Contact = () => {
  return (
    <>
    <div id="contact">
     <Navbar/>
     {/* <ContactHero/> */}
     <OfficeLocations/>
     <ContactSection/>
     
     <Footer/>

    </div>
  </>
  )
}

export default Contact