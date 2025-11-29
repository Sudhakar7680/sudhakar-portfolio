import React, { useEffect } from "react";
import digital from "../assets/digital.png";
import dashboard from "../assets/dashboard.png";
import ecobazar from "../assets/ecobazar.png";
import minions from "../assets/minions.png";
import numbergame from "../assets/numbergame.png";
import countryapi from "../assets/countryapi.png";
import marksentry from "../assets/marksentry.png";
import onlinbanking from "../assets/onlinbanking.png"
import sudhakar from "../assets/sudha portfolio.png"
import "../styles/Projects.css";

export function Projects() {
  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll(".project-card").forEach((el) => {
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
    <section className="container mt-5">
      <h2 className="text-center mb-4">Projects</h2>
      <div className="row">
        {[{ img: digital, title: "Digital Tod", desc: "A digital marketing platform with SEO, PPC, and social media tools.", link: "https://digital-tod-19112003.web.app/" },
          { img: dashboard, title: "Student Attendance Dashboard", desc: "A web-based system for tracking and managing student attendance.", link: "https://attendance-dashboard-sudha.web.app/" },
          { img: countryapi, title: "Country API", desc: "A web app fetching country details using the Rest Countries API.", link: "https://countries-api-1119ss.web.app/" },
          { img: ecobazar, title: "EcoBazar", desc: "A React.js-based e-commerce platform for eco-friendly products.", link: "https://ecobazar1119.web.app/" },
          { img: minions, title: "Minions", desc: "Fun and amusing interactive website with animations inspired by Minions.", link: "https://minions-19112003.web.app/" },
          { img: numbergame, title: "Random Number Game", desc: "A game where users guess randomly generated numbers.", link: "https://number-game-sudha1911.web.app/" },
          { img: marksentry, title: "Teacher Marks Entry System", desc: "A Java-based application for teachers to manage student marks efficiently.", link: "https://github.com/Sudhakar7680/teacher-marks" },
          { img: onlinbanking, title: "Banking Management System", desc: "Banking application with front-end,back-end,database management,and API integration.", link: "https://online-bank2024.web.app" },
          { img: sudhakar, title: "Sudhakar portfolio", desc: "Iam a Java full stack developer .This is my portfolio in this have my skills, education qualifications,projects", link: "https://sudha-portfolio.web.app/" }


        ].map((project, index) => (
          <div key={index} className="col-md-4 mt-4 d-flex">
  <div className="card project-card shadow-sm text-white text-center p-3 h-100" style={{ backgroundColor: "black", border: "2px solid #adb5bd" }}>
    <img src={project.img} className="card-img-top" alt={project.title} />
    <div className="card-body d-flex flex-column">
      <h5 className="card-title">{project.title}</h5>
      <p className="card-text flex-grow-1">{project.desc}</p>
      <a href={project.link} className="btn btn-primary mt-auto" target="_blank">Live Demo</a>
    </div>
  </div>
</div>

        ))}
      </div>
    </section>
  );
}

export default Projects;
