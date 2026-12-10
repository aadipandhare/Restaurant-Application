import React from 'react'
import './footer.css'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
} from "react-icons/fa";
// import { type } from './../../../node_modules/lucide-react/dynamic.d';


export const Footer = () => {
    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { name:"Home", path:"/"},
        { name:"Menu", path:"/menu"},
        { name:"Gallery", path:"/gallery"},
        { name:"About us", path:"/about"},
        { name:"Contact", path:"/contact"},
    ]


    const handleBackToTop =()=>{
        window.scrollTo({
            top:0,
            behavior:"smooth",
        })
    };


  return (
    
    <footer className="restaurant-footer">

        <div className='footer-top'>
            <span>✦</span>
            <span className='footer-decoration-line'/>
            <span>❧</span>
            <span className='footer-decoration-line'/>
            <span>✦</span>
        </div>



        <div className='footer-main'>

            <div className='footer-brand'>
                <a href="/" className='footer-logo'>
                    <span className='footer-logo-symbol'>❧</span>
                    <span className='footer-logo-name'>शिवजिमाया</span>
                    <span className='footer-logo-tag'>SINCE 2012</span>
                </a>

                <p className='footer-description'>
                    Experience the authentic flavours of Maharashtra. <br />
                    At Shivajimaya, every dish carries a taste of tradition, <br />
                    prepared with love and served with warmth.
                </p>

                <div className='footer-social'>
                <a 
                    href="#"
                    arai-label='Instagram'
                    className='footer-social-link'   
                > 
                 <FaInstagram size={18}/> 
                </a>

                <a 
                    href="#"
                    arai-label='Facebook'
                    className='footer-social-link'   
                > 
                 <FaFacebook size={18}/> 
                </a>

                </div>
            
            </div>

            



            <div className='footer-quicklinks'>
                <div className='footer-column'>
                    <h3>Explore</h3>
                    <span className='header-border'/>

                    <ul>
                        {quickLinks.map((link)=>(

                           <li
                             key={link.name}
                            >
                           <a 
                             href={link.path}
                            >
                                <span>✦</span>
                                {link.name}
                            </a>
                           </li>     
                        ))}
                    </ul>

                </div>

            </div>





            {/* contact */}
            <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>
            <span className="header-border" />

            <div className="footer-contact-item">
                <MapPin size={18} />
                <p>
                Add your restaurant address here
                </p>
            </div>

            <div className="footer-contact-item">
                <Phone size={18} />
                <a href="tel:+910000000000">
                Add your phone number
                </a>
            </div>

            <div className="footer-contact-item">
                <Mail size={18} />
                <a href="mailto:your@email.com">
                Add your email address
                </a>
            </div>
            </div>



            {/* opening hours */}
            <div className='footer-column'>
                <h3>Opening Hours</h3>
                <span className="header-border" />

                <div className="footer-hours">
                    <Clock size={19} />
                    <div>
                        <p>Monday - Sunday</p>
                        <strong>10am : 11pm</strong>
                    </div>
                </div>

                <a href="/contact" className="footer-contact-button">
                Visit Us
                <ArrowUpRight size={16}/>
                </a>
            </div>



             {/* Bottom bar */}
        <div className="footer-bottom">
            <p>
            © {currentYear} Shivajimaya. All rights reserved.
            </p>

            <p className="footer-made-with">
            Made with <span>♥</span> for food lovers
            </p>

            <button
            type="button"
            className="footer-back-top"
            onClick={handleBackToTop}
            aria-label="Back to top"
            >
            Back to Top
            <ArrowUp size={15} />
            </button>
      </div>



        </div>

    </footer>
  )
}
