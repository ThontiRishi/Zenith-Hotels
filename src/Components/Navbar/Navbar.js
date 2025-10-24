import React, { useState, useEffect } from 'react';
import './navbar1.css';
import { Link } from 'react-router-dom';
import { MdClose } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";  
import { FaPhoneAlt } from "react-icons/fa"; 
import { FaRegEnvelope } from "react-icons/fa";   

export default function Navbar() {
  const [click, setClick] = useState(false);

  // 👇 This hides the control buttons when the menu is open
  useEffect(() => {
    const controlButtons = document.querySelector('.control-btn');
    if (controlButtons) {
      if (click) {
        controlButtons.classList.add('hide');
      } else {
        controlButtons.classList.remove('hide');
      }
    }
  }, [click]);

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  return (
    <>
      <nav className='navbar'>
        <div className='container flex_space'>
          <div className='menu-icon' onClick={handleClick}>
            {click ? <MdClose className='nav-icons' /> : <FaBars className='nav-icons' />}
          </div>

          <ul className={click ? 'nav-menu active' : 'nav-menu'}>
            <li><Link to='/' onClick={closeMobileMenu}>HOME</Link></li>
            <li><Link to='/about' onClick={closeMobileMenu}>ABOUT</Link></li>
            <li><Link to='/gallery' onClick={closeMobileMenu}>GALLERY</Link></li>
            <li><Link to='/destination' onClick={closeMobileMenu}>DESTINATION</Link></li>
            <li><Link to='/blog' onClick={closeMobileMenu}>BLOG</Link></li>
            <li><Link to='/reviews' onClick={closeMobileMenu}>REVIEWS</Link></li>
            <li><Link to='/contact' onClick={closeMobileMenu}>CONTACT US</Link></li>
          </ul>

          <div className='login-area flex'>
            <li>
              <Link to='/sign-in' onClick={closeMobileMenu}>
                <FaChevronRight className='nav-icons-right' />Sign In
              </Link>
            </li>
            <li>
              <Link to='/register' onClick={closeMobileMenu}>
                <FaChevronRight className='nav-icons-right' />Register
              </Link>
            </li>
            <li>
              <Link to='/contact' onClick={closeMobileMenu}>
                <button className='primary-btn'>Request a Quote</button>
              </Link>
            </li>
          </div>
        </div>
      </nav>

      <header>
        <div className='container flex_space'>
          <div className='logo'>
            <img src="./Images/logo.png" alt="image-logo" width="120px" height="80px" />
          </div>

          <div className='contact flex_space'>
            <div className='box flex_space'>
              <div className='icons'>
                <FaRegClock className='header-icons' />
              </div>
              <div className='text'>
                <h4>Working Hours</h4>
                <Link to="/contact">Monday-Sunday: 9.00am to 6.00pm</Link>
              </div>
            </div>

            <div className='box flex_space'>
              <div className='icons'>
                <FaPhoneAlt className='header-icons' />
              </div>
              <div className='text'>
                <h4>Call US</h4>
                <Link to="/contact">+91 12345 67890</Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
