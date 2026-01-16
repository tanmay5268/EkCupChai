import React from 'react'
import Navbar from '../components/Navbar'
import CallToAction from '../components/CallToAction'
import Features from '../components/Features'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import Publish from '../components/Publish'
import Testimonials from '../components/Testimonials'
const Home = () => {
  return (
    <div>
    <Navbar />
    <Hero />
    <HowItWorks />
    <Features />
    <Publish />
    <Testimonials />
    <CallToAction />
    <Footer />
    </div>
  )
}

export default Home