import React, { useEffect, useState } from "react";
import { FaJs, FaReact, FaHtml5, FaCss3Alt, FaBootstrap, FaDatabase, FaJava, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiSpringboot, SiFirebase } from "react-icons/si";
import "../styles/Skills.css";
import { Card } from "react-bootstrap";

const skillsData = [
  { id: 1, name: "JavaScript", icon: <FaJs size={50} color="#F7DF1E" />, animation: "fade-left" },
  { id: 2, name: "React.js", icon: <FaReact size={50} color="#61DAFB" />, animation: "fade-right" },
  { id: 3, name: "HTML5", icon: <FaHtml5 size={50} color="#E34F26" />, animation: "fade-up" },
  { id: 4, name: "CSS3", icon: <FaCss3Alt size={50} color="#1572B6" />, animation: "fade-down" },
  { id: 5, name: "Bootstrap", icon: <FaBootstrap size={50} color="#7952B3" />, animation: "fade-left" },
  { id: 6, name: "MySQL", icon: <FaDatabase size={50} color="#4479A1" />, animation: "fade-right" },
  { id: 7, name: "Java", icon: <FaJava size={50} color="#007396" />, animation: "fade-up" },
  { id: 8, name: "Spring Boot", icon: <SiSpringboot size={50} color="#6DB33F" />, animation: "fade-down" },
  { id: 9, name: "Git", icon: <FaGitAlt size={50} color="#F05032" />, animation: "fade-left" },
  { id: 10, name: "GitHub", icon: <FaGithub size={50} color="#181717" />, animation: "fade-right" },
  { id: 11, name: "Firebase", icon: <SiFirebase size={50} color="#FFCA28" />, animation: "fade-up" },
];

const Skills = () => {
  const [selectedSkill, setSelectedSkill] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll(".skill-card").forEach((el) => {
        const position = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (position < windowHeight - 100) {
          el.classList.add("visible");
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="skills" className="container mt-5">
      <h2 className="text-center text-white">Skills</h2>
      <div className="row text-center mt-5 row-cols-1 row-cols-md-3 g-4">
        {skillsData.map((skill) => (
          <div key={skill.id} className="col">
            <Card className="skill-card text-center p-3 shadow-lg" style={{ backgroundColor: "black", color: "white", border: "2px solid rgb(77 101 131)" }} data-animation={skill.animation} onClick={() => setSelectedSkill(skill.name)}>
              <Card.Body>
                {skill.icon}
                <Card.Title className="mt-2">{skill.name}</Card.Title>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
      {selectedSkill && (
        <div className="selected-skill text-center mt-4 p-3 shadow-lg" style={{ backgroundColor: "black", color: "white", border: "2px solid rgb(77 101 131)" }}>
          <h4>{selectedSkill}</h4>
          <p>More details about {selectedSkill}...</p>
        </div>
      )}
    </section>
  );
};

export default Skills;
