import React from 'react'
import HeroPage from './Pages/HeroPage'
import PlantsShowcase from './Pages/PlantsShowcase'
import AboutPage from './Pages/AboutPage';
import 'remixicon/fonts/remixicon.css';
import Footer from './components/Footer';
import Cta from './components/CTA';

const App = () => {
  return (
    <div>
      <HeroPage />
      <PlantsShowcase/>
      <AboutPage/>
      <Cta/>
      <Footer/>
    </div>
  )
}

export default App