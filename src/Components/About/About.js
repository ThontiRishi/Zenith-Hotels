import React from 'react'
import AboutCard from './AboutCard'
import { FaArrowRight } from "react-icons/fa";
import { FaPlayCircle } from "react-icons/fa";
import Headtitle from '../Home/HeadTitle/Headtitle';



export default function About() {
  return (
    <>
    <Headtitle/>
    <section className='about top'>
        <div className='container'> 
            <AboutCard/>
        </div>

    </section>
    <section className='features top'>
      <div className='container aboutCard flex_space'>
        <div className='row row1'>
          <h1> Our<span> Features</span></h1>
       <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
        </p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
        </p>
        <button className='secondary-btn'>Explore More<FaArrowRight className='arrow-icon'/> </button>
        </div>
        <div className='row image'>
              <img src="./Images/features-img1.jpg" width="550px" height="330px"/>
              <div className='control-btn'>
                <button className='prev'>
                  <FaPlayCircle className='about-icons'/>
                </button>
          
              </div>
             </div>
      </div>
    </section>
  
      
    </>
  )
}
