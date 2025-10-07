import React from "react";
import './Footer.css'
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer top">
     
      <div className="company">
        <h1>Company</h1>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/destination">Destination</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/reviews">Reviews</Link>
      </div>

      
      <div className="contact">
        <h1>Contact</h1>
        <Link to="/help">Help Center</Link>
        <Link to="/contact">Contact Us</Link>
        <Link to="/faq">FAQ's</Link>
      </div>

      
      <div className="payment">
        <h1>Payments</h1>
        <div className="images">
          <img src="./Images/Payments/master card.jpg" alt="MasterCard" />
          <img src="./Images/Payments/American express.png" alt="American Express" />
          <img src="./Images/Payments/visa card.png" alt="Visa" />
          <img src="./Images/Payments/Paypal_2014_logo.png" alt="PayPal" />
        </div>
        <div className="content">
          <p>You can pay the charges of booking amount directly through online payments.</p>
        </div>
      </div>

      
      <div className="newsletter">
        <h1>Subscribe to our Newsletter</h1>
        <form>
          <input type="email" placeholder="Enter your email" />
          <button type="submit">Subscribe</button>
        </form>
      </div>

      <hr/>

     
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Rishi. All Rights Reserved.</p>

        <div className="social-media">
          <h3>Follow us on</h3>
          
            <FaFacebook className="socialmedia-icons" />
         
         
            <FaInstagram  className="socialmedia-icons"/>
          
         
            <FaXTwitter className="socialmedia-icons" />
          
         
            <FaYoutube className="socialmedia-icons"/>
          
        </div>
      </div>
    </footer>
  );
}
