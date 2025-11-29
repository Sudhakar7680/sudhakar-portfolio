import sudhakar1 from '../assets/sudhakar1.jpg';
import  '../styles/Hero.css';
export function Hero() {
  return (
    <section id="hero" className="container mt-5 d-flex align-items-center justify-content-around">
      <div>
        <h1>Java Full Stack Developer</h1>
        <p>Building scalable and efficient web applications.</p>
      </div>
      <div>
        <img src={sudhakar1} alt="My Profile" className="img-fluid rounded-4" width="250" />
      </div>
    </section>
  );
}

export default Hero;
