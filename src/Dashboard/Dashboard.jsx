import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import About from './About'
import Blur from '../BlurBackground/Blur.jsx'
import Footer from './Footer.jsx'
import SubFooter from '../All_right_reserv/SubFooter.jsx'
import Client from './Client.jsx'

const Dashboard = () => {
  return (
    <div>
    <Navbar/>
    <Hero/>
    <Client/>
    <About/>

    <Footer/>
    <SubFooter/>
     <Blur
    target="page"
    position="bottom"
    height="5rem"
    
    strength={2}
    divCount={5}
    curve="bezier"
    exponential={true}
    opacity={1}
  />
    </div>
  )
}

export default Dashboard