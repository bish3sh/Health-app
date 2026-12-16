import React from 'react'
import HeroSection from './components/home/HeroSection'
import Services from './components/home/Services'
import Condition from './components/home/Condition'
import HeroAbout from './components/home/HeroAbout'
import DocTeam from './components/home/DocTeam'
import FindCare from './components/home/FindCare'
import Visit from './components/home/Visit'
import Testimonial from './components/home/Testimonial'

const page = () => {
  return (
    <div>
      <HeroSection />
      <HeroAbout />
      <FindCare />
      {/* <DocTeam /> */}
      <Services />
      {/* <Condition /> */}
      <Testimonial />
      <Visit />
    </div>
  )
}

export default page
