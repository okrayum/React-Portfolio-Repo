import React from 'react';
import "./Main.css";
import myImage from "../images/me2.png";

const Main = () => (
  <section id="home" className="main" aria-label="Introduction">
    <h1>I'm Jason Morgan</h1>
    <p>Software Engineer, Growth Mindset, Lifelong Learner</p>
    <div className="hero-links" aria-label="Get in touch and profiles">
      <a href="#contact">Contact me</a>
      <a href="https://github.com/okrayum">GitHub</a>
      <a href="https://www.linkedin.com/in/jason-morgan-dev/">LinkedIn</a>
    </div>
    <img src={myImage} alt="Jason Morgan" />
  </section>
);

export default Main;