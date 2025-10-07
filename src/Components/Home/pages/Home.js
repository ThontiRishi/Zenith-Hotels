import React from 'react'
import Hero from '../Hero'
import HomeAbout from '../HomeAbout'
import DestinationHome from '../Destina/DestinationHome'
import MostPopular from '../popular/MostPopular'
import { BiDownArrow } from 'react-icons/bi'
import Work from '../Work/Work'
import Footer from '../Footer/Footer'
// import Gallery from '../gallery/Gallery'




export default function Home() {
  return (
    <div>
      
      <Hero/>
      <HomeAbout/>
      <MostPopular/>
      <DestinationHome/>
      <Work/>
      <Footer/>
       
    </div>
  )
}

