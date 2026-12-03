import './About.css';
import aboutImage from '../../assets/about-consulting.png';

const strengths = [
  { title: 'Strategic Consulting', text: 'Tailored roadmaps for your unique business needs.' },
  { title: 'End-to-End Support', text: 'From procurement to dedicated helpdesk assistance.' },
  { title: 'Security First', text: 'Security considered in every deployment.' }
];

const About = () => (
  <section className="about-section" id="about">
    <div className="about-top">
      <div>
        <span className="about-overline">ABOUT US</span>
        <h2>Your Trusted Partner in Digital Transformation</h2>
      </div>
      <div className="about-summary">
        <p>
          AnonTech Solutions is a Value-Added Reseller (VAR) dedicated to bridging the gap
          between complex enterprise technology and growing businesses.
        </p>
        <a href="#contact">Talk to us</a>
      </div>
    </div>

    <img
      src={aboutImage}
      alt="Business consultants meeting in a digital technology environment"
      className="about-banner"
      loading="lazy"
    />

    <div className="about-strengths">
      {strengths.map((item) => (
        <div className="about-strength" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default About;
