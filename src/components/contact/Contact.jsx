import React from 'react';
import { GoLocation } from "react-icons/go";
import { AiOutlinePhone } from "react-icons/ai";
import { RxEnvelopeClosed } from "react-icons/rx";
import ContactForm from '../contactForm/ContactForm';
import SocialIcons from '../social/SocialIcons';
import "./Contact.css";

const Contact = () => {
  return (
    <div id="contact" className="contact">

      <h2 className="aboutName">Contact Me</h2>
      <div className="divider"></div>

      <div className="contactDetails">
        <p><GoLocation size={35} className='locationIcon' aria-hidden="true" /> <span>Phoenix, US</span></p>

        <p><AiOutlinePhone size={35} className='phoneIcon' aria-hidden="true" /> <a href="tel:+16027301977">602-730-1977</a></p>
        
        <p><RxEnvelopeClosed size={35} className='envelopeIcon' aria-hidden="true" /> <a href="mailto:jasonmorgan.dev@gmail.com">jasonmorgan.dev@gmail.com</a></p>
      </div>

      <p className="aboutMe aboutContact">Let's get in touch. Send me a message:</p>

      <ContactForm />
      <SocialIcons />


    </div>
  )
}

export default Contact
