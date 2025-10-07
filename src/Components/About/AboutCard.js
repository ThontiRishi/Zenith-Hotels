import React from 'react'
import './about.css'
import { FaArrowRight } from "react-icons/fa";
import { FaPlayCircle } from "react-icons/fa";




export default function AboutCard() {
  return (
    <div className='aboutCard mtop flex_space'>
     <div className='row row1'>
        <h2> About Us</h2>
        <h1> We <span> provide Solution </span> to grow your business</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
          </p>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
        </p>
        <button className='secondary-btn'>Explore More   <FaArrowRight className='arrow-icon'/> </button>
     </div>
     <div className='row image'>
      <img src="./Images/about-img1.jpg"  width="550px" height="330px"/>
      <div className='control-btn'>
        {/* <button className='prev'>
          <FaPlayCircle className='about-icons'/>
        </button> */}
  
      </div>
     </div>

    </div>
  )
}
