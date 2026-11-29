import './Hero.css';
import { FaArrowRight, FaChartLine, FaLightbulb, FaShieldAlt } from 'react-icons/fa';
import heroImage from '../../assets/consult.png';

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-copy">
            <h1>AnonTech Solutions</h1>
            <h2>Empowering Businesses with Enterprise Technology</h2>
            <p>
              Innovative value-oriented tech services for organizations and growing brands.
            </p>
            <div className="hero-actions">
              <a className="hero-btn hero-btn-primary" href="#about">
                LEARN MORE <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src={heroImage}
              alt="Digital business tools displayed on a tablet"
              className="hero-visual-image"
            />
          </div>
        </div>

        <div className="hero-highlights">
          <div className="hero-highlight">
            <span className="hero-highlight-icon"><FaLightbulb aria-hidden="true" /></span>
            <div className="hero-highlight-copy">
              <span className="hero-highlight-label">Innovation</span>
              <h3>We Focus On Digital Transformation</h3>
              <p>Driving business growth through cutting-edge hardware and software integration.</p>
            </div>
          </div>
          <div className="hero-highlight">
            <span className="hero-highlight-icon"><FaShieldAlt aria-hidden="true" /></span>
            <div className="hero-highlight-copy">
              <span className="hero-highlight-label">Reliability</span>
              <h3>A Dependable Tech Partner</h3>
              <p>Ensuring your enterprise systems are always available and highly secure when needed.</p>
            </div>
          </div>
          <div className="hero-highlight">
            <span className="hero-highlight-icon"><FaChartLine aria-hidden="true" /></span>
            <div className="hero-highlight-copy">
              <span className="hero-highlight-label">Efficiency</span>
              <h3>Optimized IT Operations</h3>
              <p>Providing robust operational structures to offer seamless and reliable technology services.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;