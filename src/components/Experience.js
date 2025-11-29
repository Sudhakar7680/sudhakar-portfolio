import hashInclude from '../assets/hash-include-logo.svg';
import '../styles/Experience.css';
export function Experience() {
  return (
    <section id="experience" className="container mt-5">
      <h2 className="text-center mb-4">Experience</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
        <div className="card shadow-sm text-white" style={{ backgroundColor: "#092835" }}>
        <a href="https://hashinclude.info/portfolio/INC2024-042" target="_blank" rel="noopener noreferrer">
        <img src={hashInclude} className="card-img-top mx-auto mt-3" alt="Company Logo" style={{  height: "69px" }} />
        </a>
            <div className="card-body text-center">
              <h5 className="card-title">FrontEnd Developer Intern</h5>
              <h6 className="card-subtitle mb-2 text-muted">hashInclude Company</h6>
              <p className="card-text"><strong>Start Date:</strong> July 2024 - <strong>End Date:</strong> September 2024</p>
              <p className="card-text">During my internship, I gained hands-on experience in full-stack development using Java, Spring Boot, React.js, and MySQL. I worked on building scalable web applications, optimizing backend performance, and creating responsive UI components.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;