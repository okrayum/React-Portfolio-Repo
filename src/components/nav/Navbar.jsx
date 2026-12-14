import React from 'react';
import { BiHomeAlt2 } from "react-icons/bi";
import { BsPerson, BsEye } from "react-icons/bs";
import { RxEnvelopeClosed } from "react-icons/rx";
import "./Navbar.css";
import myImage from "../images/me2.png";

const Navbar = () => {
  return (
    <nav className="navbar" aria-label="Main navigation">

      <div className="image">
        <img src={myImage} alt="Myself" width="100%" />
      </div>

      <ul className="nav">

        <li className="link">
          <a href="#home">
            <BiHomeAlt2 size={50} className='icon' />
            <div>HOME</div>
          </a>
        </li>

        <li className="link">
          <a href="#about">
            <BsPerson size={50} className='icon' />
            <div>ABOUT</div>
          </a>
        </li>

        <li className="link">
          <a href="#projects">
            <BsEye size={50} className='icon' />
            <div>WORK</div>
          </a>
        </li>

        <li className="link">
          <a href="#contact">
            <RxEnvelopeClosed size={50} className='icon' />
            <div>CONTACT</div>
          </a>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;
