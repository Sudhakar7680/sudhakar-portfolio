import sudhakar2 from'../assets/sudhakar2.jpg';
export function About() {
  return (
    <section id="about" className="container mt-5">
      <h2 className="text-center mb-4">About Me</h2>
      <div className="row align-items-center">
        <div className="col-md-6 text-center">
          <img src={sudhakar2} alt="My Profile" className="img-fluid rounded" width="300" />
        </div>
        <div className="col-md-6">
          <p>I am a passionate Java Full Stack Developer with experience in building scalable web applications using modern technologies like Java, Spring Boot, React.js, and more. I love coding, problem-solving, and continuously learning new technologies to enhance my skills.</p>
        </div>
      </div>
    </section>
  );
}

export default About;