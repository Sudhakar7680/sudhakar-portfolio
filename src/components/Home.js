import React, { useRef } from "react";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Skills from "./Skills";
import Education from "./Education";
import Projects from "./Projects";
import Contact from "./Contact";

const Home = () => {
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const educationRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  return (
    <div>
      <Hero />
      <div id="about" ref={aboutRef}><About /></div>
      <div id="experience" ref={experienceRef}><Experience /></div>
      <div id="skills" ref={skillsRef}><Skills /></div>
      <div id="education" ref={educationRef}><Education /></div>
      <div id="projects" ref={projectsRef}><Projects /></div>
      <div id="contact" ref={contactRef}><Contact /></div>
    </div>
  );
};

export default Home;
