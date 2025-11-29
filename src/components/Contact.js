import React from "react";
import "../styles/Contact.css";

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-heading">Contact Details</h2>

      {/* Resume Button */}
      <a href="/sudhakar_kohir-resume.pdf" download className="resume-btn">
        Resume
      </a>

      {/* Contact Info */}
      <div className="contact-details">
        <div className="contact-item">
          <i className="fas fa-phone"></i>
          <span>+91 7680921209</span>
        </div>
        <div className="contact-item">
          <i className="fas fa-envelope"></i>
          <span>kohirsudhakar123@gmail.com</span>
        </div>
        <div className="contact-item">
          <i className="fas fa-map-marker-alt"></i>
          <span>Hyderabad</span>
        </div>
      </div>

      {/* Social Icons */}
      <div className="social-icons">
        <a href="https://www.linkedin.com/in/kohir-sudhakar-7b1353224/" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-linkedin-in"></i>
        </a>
        <a href="https://github.com/Sudhakar7680" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://www.instagram.com/sudhakarkohir?igsh=MXU1bmgzczcyaThqMg==" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="mailto:kohirsudhakar123@gmail.com">
          <i className="fas fa-envelope"></i>
        </a>
      </div>
    </section>
  );
}

export default Contact;
