
import React, { useState } from 'react'
import './navbar1.css'
import { Link } from 'react-router-dom'
import { MdClose } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";  
import { FaPhoneAlt } from "react-icons/fa"; 
import { FaRegEnvelope } from "react-icons/fa";   





export default function Navbar() {
    const[click, setClick] = useState(false)

    const handleClick = ()=>setClick(!click)
    const closeMobileMenu= ()=>setClick(false)
  return (
    <>
    <nav className='navbar'>
        <div className='container flex_space'>
            <div className='menu-icon' onClick={handleClick}>
                {click ? <MdClose className='nav-icons'/> : <FaBars className='nav-icons'/>}

            </div>
            <ul className={click? 'nav-menu active':"nav-menu"}>
                 <li><Link to='/' closeMobileMenu>HOME</Link></li>
                  <li><Link to='/about' closeMobileMenu>ABOUT</Link></li>
                  <li><Link to='/gallery' closeMobileMenu>GALLERY</Link></li>
                  <li><Link to='/destination' closeMobileMenu>DESTINATION</Link></li>
                  <li><Link to='/blog' closeMobileMenu>BLOG</Link></li>
                  <li><Link to='/reviews'closeMobileMenu>REVIEWS</Link></li>
                  <li><Link to='/contact'>CONTACT US</Link> </li>
            </ul>
           <div className='login-area flex'>
            <li>
            <Link to='/sign-in'>
            <FaChevronRight className='nav-icons-right'/>Sign In
            </Link>
            </li>
            <li>
            <Link to='/register'>
            <FaChevronRight className='nav-icons-right'/>Register
            </Link>
            </li>
            <li>
            <Link to='/contact'>
           <button className='primary-btn'>Request a Quote</button>
            </Link>
            </li>

           </div>
        </div>
    </nav>

    <header>
        <div className='container flex_space'>
            <div className='logo'>
                <img src=" ./Images/logo.png" alt="image-logo"  width="120px" height="80px" />
            </div>
            <div className='contact flex_space'>

                <div className='box flex_space'>
                    <div className='icons' >
                        <FaRegClock className='header-icons'/>
                    </div>
                    <div className='text'>
                        <h4> Working Hours</h4>
                        <Link to="/contact">Monday-Sunday: 9.00am to 6.00pm</Link>
                    </div>
                </div>

                <div className='box flex_space'>
                 <div className='icons' >
                    <FaPhoneAlt className='header-icons'/>
                    </div>
                    <div className='text'>
                        <h4>Call US Hours</h4>
                        <Link to="/contact">+91 12345 67890</Link>
                    </div>
                </div>

              {/* <div className='box flex_space'>
                 <div className='icons' >
                    <FaRegEnvelope className='header-icons'/>
                    </div>
                    <div className='text'>
                        <h4>Mail us</h4>
                        <Link to="/contact">infozenith@gmail.com</Link>
                    </div>
                </div> */}


            </div>
        </div>
    </header>
    </>
  )
}
