import React, { useEffect } from "react";
import mrem from "../assets/mrem.jpg";
import tsms from "../assets/tsms.jpg";
import "../styles/Education.css";

export function Education() {
  useEffect(() => {
    const handleScroll = () => {
      document.querySelectorAll(".education-card").forEach((el) => {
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
    <section id="education" className="container mt-5">
      <h2 className="text-center mb-4">Education</h2>
      <div className="row">
        <div className="col-md-4">
          <div className="card education-card shadow-sm text-center text-white p-3 h-100" style={{ backgroundColor: "#092835", border: "2px solid rgb(87 78 143)" }}>
            <img src={mrem} className="card-img-top mx-auto mt-2" alt="College 1" style={{ width: "318px", height: "134px" }} />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Malla Reddy Engineering College and Management Sciences</h5>
              <p className="card-text">B.Tech in Computer Science</p>
              <p className="card-text">CGPA: 7.51 | Year: 2024</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card education-card shadow-sm text-center text-white p-3 h-100" style={{ backgroundColor: "#092835", border: "2px solid rgb(87 78 143)" }}>
            <img src={tsms} className="card-img-top mx-auto mt-2" alt="College 2" style={{ width: "318px", height: "134px" }} />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Telangana State Model School and Junior College</h5>
              <p className="card-text">Intermediate (MPC)</p>
              <p className="card-text">Percentage: 88.7% | Year: 2020</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card education-card shadow-sm text-center text-white p-3 h-100" style={{ backgroundColor: "#092835", border: "2px solid rgb(87 78 143)" }}>
            <img src={tsms} className="card-img-top mx-auto mt-2" alt="College 3" style={{ width: "318px", height: "134px" }} />
            <div className="card-body d-flex flex-column">
              <h5 className="card-title">Telangana State Model School and Junior College</h5>
              <p className="card-text">Secondary School (SSC)</p>
              <p className="card-text">CGPA: 7.3 | Year: 2018</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
