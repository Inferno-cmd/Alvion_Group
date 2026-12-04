import './Hero.css';
import heroImage from '../../assets/consult.png';

const Hero = () => (
  <section className="hero-section" id="hero">
    <div className="hero-grid">
      <div className="hero-copy">
        <div className="hero-tagline">
          <span className="hero-pill">IT Solutions</span>
          <span>Support, hardware and websites</span>
        </div>
        <h1>
          Technology <br />That Drives <span>Your Business</span>
        </h1>
        <p className="hero-intro">
          We set up, secure and maintain the technology your organisation relies on,
          from computers and networks to websites and cloud backup.
        </p>
        <div className="hero-actions">
          <a className="hero-btn hero-btn-primary" href="#contact">Get a Quote</a>
          <a className="hero-btn hero-btn-secondary" href="#services">View Our Services</a>
        </div>
        <div className="hero-tags">
          <a href="#services">4 service areas</a>
          <a href="#contact">Free first consultation</a>
          <a
            className="hero-location"
            href="https://www.google.com/maps/search/?api=1&query=Nairobi,+Kenya"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="hero-pin" aria-hidden="true" />
            Nairobi, Kenya
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-circle" aria-hidden="true" />
        <img src={heroImage} alt="Digital business tools displayed on a tablet" className="hero-image" />
        <div className="hero-card hero-card-top">
          <strong>Managed IT</strong>
          <span>Maintenance and helpdesk</span>
        </div>
        <div className="hero-card hero-card-bottom">
          <strong>Cloud &amp; Backup</strong>
          <span>Protect your business data</span>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
