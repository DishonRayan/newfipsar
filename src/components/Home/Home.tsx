
import React, { useState, useEffect, useRef } from 'react';
import { 
  Home as HomeIcon, 
  Users, 
  ShieldCheck, 
  Building2, 
  Target, 
  Wrench, 
  Activity, 
  Cpu, 
  CheckCircle2, 
  BarChart3, 
  Lightbulb, 
  Mail 
} from 'lucide-react';
import CtaSection from './CtaSection'
// import NewwhyChoose from './NewwhyChoose'
// import { Element } from 'react-scroll';
import ARResult from './ARResult'
// import HeroComponent from './HeroComponent'
// import WhoWeAre from './WhoWeAre'
// import Newwhoweare from './Newwhoweare'
// import NewHeroSection from './NewHeroSection'
// import { NewResultyou } from './NewResultyou'
// import ARWhatwesolve from './ARWhatwesolve'
import ARWhyChoose from './ARWhyChoose'
// import WhyChooseUs from './WhyChooseUs'
// import ResultsSection from './ResultsSection'
import { OvalWhatweSolve } from './OvalWhatweSolve'
import LittleService from './LittleService'
import AboutFipsar from './AboutFipsar'
import HowweWork from './HowweWork'
import TrustCredibility from './TrustCredibility'
import Whowesupport from './Whowesupport'
import ModelsHome from './ModelsHome'
// import Herovideo from './Herovideo'
import Carousek from './Carousek'
import InsightsSection from './InsightsSection'
import StickyBottomNav from './StickyBottom';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}



const Home = () => {

 const [activeSection, setActiveSection] = useState<string>('hero');

  const navItems: NavItem[] = [
    { id: 'hero', label: 'Home', icon: <HomeIcon size={20} /> },
    { id: 'whowesupport', label: 'Who We Support', icon: <Users size={20} /> },
    { id: 'trust', label: 'Trust & Creditbility', icon: <ShieldCheck size={20} /> },
    { id: 'about', label: 'About', icon: <Building2 size={20} /> },
    { id: 'solve', label: 'What we Solve', icon: <Target size={20} /> },
    { id: 'services', label: 'Services', icon: <Wrench size={20} /> },
    { id: 'work', label: 'How we work ', icon: <Activity size={20} /> },
    { id: 'models', label: 'Engagement Models', icon: <Cpu size={20} /> },
    { id: 'why', label: 'Why Fipsar?', icon: <CheckCircle2 size={20} /> },
    { id: 'results', label: 'Results You can Expect', icon: <BarChart3 size={20} /> },
    { id: 'insights', label: 'Insights', icon: <Lightbulb size={20} /> },
    { id: 'cta', label: 'Contact', icon: <Mail size={20} /> },
  ];

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);



  return (
    <>

     {/* <div className="relative "> */}
{/* <Herovideo/> */}
<Carousek id="hero" />
      {/* <HeroComponent/> */}
      <Whowesupport id='whowesupport'/>
      {/* <WhoWeAre/> */}
      {/* <WhatWeSolve/> */}
      {/* <NewwhyChoose/> */}
     {/* <ARResult/> */}
      {/* <CtaSection/> */}



      {/* <Hero/> */}
      {/* <NewHeroSection/>  */}
      {/* <Newwhoweare/> */}
      {/* <Whowesupport/> */}

      <TrustCredibility id='trust'/>
      <AboutFipsar id='about'/>
      <OvalWhatweSolve id='solve'/>
      <LittleService id='services'/>
      <HowweWork id='work'/>
<ModelsHome id='models'/>
   {/* <NewwhyChoose/> */}


   
   <ARWhyChoose id="why"/>
      {/* <ARWhatwesolve/> */}
      {/* <WhyChooseUs/> */}
      {/* <NewwhyChoose/> */}
      {/* <ARWhyChoose/> */}
    
      {/* <NewwhyChoose/> */}
      {/* <ResultsSection/>
      <NewResultyou/> */}
   <ARResult id='results'/>
   <InsightsSection id='insights'/>
      <CtaSection id='cta'/> 

  {/* <StickyBottom items={navItems} activeSection={activeSection} /> */}
  <StickyBottomNav  items={navItems} activeSection={activeSection}/>
     {/* </div> */}

    </>
  )
}

export default Home
