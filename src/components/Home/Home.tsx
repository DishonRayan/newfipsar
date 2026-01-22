// import React from 'react'
// import WhatWeSolve from './WhatWeSolve'
import CtaSection from './CtaSection'
// import NewwhyChoose from './NewwhyChoose'
import Newwhoweare from './Newwhoweare'
import NewHeroSection from './NewHeroSection'
// import { NewResultyou } from './NewResultyou'
import ARWhatwesolve from './ARWhatwesolve'
import ARWhyChoose from './ARWhyChoose'
import ARResult from './ARResult'

const Home = () => {
  return (
    <>
      {/* <Hero/> */}
      <NewHeroSection/>
      {/* <WhoWeAre/> */}
      <Newwhoweare/>
      <ARWhatwesolve/>
      {/* <WhatWeSolve/> */}
      {/* <WhyChooseUs/> */}
      <ARWhyChoose/>
      <ARResult/>
      {/* <NewwhyChoose/> */}
      {/* <ResultsSection/> */}
      {/* <NewResultyou/> */}
      <CtaSection/>
    </>
  )
}

export default Home
