import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/sections/hero'
import FeaturedCategories from '../components/sections/categories'
import SignatureCollection from '../components/sections/Collection'
import Testimonials from '../components/sections/Testimonials'
import OurStory from '../components/sections/OurStory'
import FAQ from '../components/sections/FAQ'
import Contact from '../components/sections/contacts'
import NewArrivalsPopup from '../components/NewArrival'

const LandingPage = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <OurStory/>
        <FeaturedCategories/>
        <SignatureCollection/>
        <Testimonials/>
        <FAQ/>
        <Contact/>
        <NewArrivalsPopup/>
    </div>
  )
}

export default LandingPage