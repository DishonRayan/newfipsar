
import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import AboutUs from './components/Aboutus/AboutUs'
import {Routes, Route} from 'react-router-dom'
import Home from './components/Home/Home'
import { ScrollToTop } from './components/ScrollToTop'
import ManagedServices from './components/services/ManagedServices/ManagedServices'
import Solutions from './components/Solutions/Solutions'
import InsightsSection from './components/insights/InsightsSection'
import GoestoTop from './components/GoestoTop'
import Industry from './components/industry/Industry'
import Careers from './components/Careers/Careers'
import Partnership from './components/Partnership/Partnership'
import Contact from './components/Contact/Contact'
import DemoDataEngineer from './components/services/DemoDataEngineer'
import DemoBusinessInt from './components/services/DemoBusinessInt'
import DemoAiMachine from './components/services/DemoAiMachine'
import Demosalesforce from './components/services/Demosalesforce'
import DemoDataGovernance from './components/services/DemoDataGovernance'
import Demodigital from './components/services/Demodigital'
import { SerivceSection } from './components/services/SerivceSection'


function App() {
 

  return (
    <>

  
 
    <GoestoTop/>
    <Header/>
      <Routes>
       
        <Route path='/' element ={<Home/>}/>
        <Route path='/aboutus' element ={<AboutUs/>}/>
        <Route path='/service/aimachine' element ={<DemoAiMachine/>}/>
        <Route path='/service/businessIntelligence' element ={<DemoBusinessInt/>}/>
        <Route path='/service/governance' element ={<DemoDataGovernance/>}/>
        <Route path='/service/managedservice' element ={<ManagedServices/>}/>
        <Route path='/service/salesforce' element ={<Demosalesforce />}/>
        <Route path='/service/dataengineering' element ={<DemoDataEngineer />}/>
        <Route path='/solutions' element ={<Solutions/>}/>
        <Route path='/insights' element ={<InsightsSection/>}/>
        <Route path='/industry' element ={<Industry/>}/>
        <Route path='/service/digitaltransformation' element ={<Demodigital/>}/>
        <Route path='/career' element ={<Careers/>}/>
        <Route path='/partners' element ={<Partnership/>}/>
        <Route path='/contact' element ={<Contact/>}/>
        <Route path='/service' element ={<SerivceSection/>}/>
      </Routes>
      <ScrollToTop position="right"/>
    <Footer/>
 


    </>
  )
}

export default App
