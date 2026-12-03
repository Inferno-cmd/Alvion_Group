import { useState } from 'react';
import './Footer.css';
import LegalModal from "./LegalModal"; 
import { 
  FaWhatsapp, 
  FaFacebookF 
} from 'react-icons/fa'; 

const legalContent = {
  privacy: (
    <>
      <p>When you use our contact form, we collect the details you enter: your name, email address, message and service preferences, plus your company and phone number if you provide them. We use them to respond to your enquiry. The form is processed by Formspree.</p>
      <p>We use Google Analytics only if you accept analytics cookies. You can change your choice at any time under Cookie settings.</p>
      <p>To ask for access to, correction of or deletion of your personal information, email anontechsupport@gmail.com.</p>
    </>
  ),
  security: (
    <>
      <p>Please do not send passwords, payment card details or other sensitive information through the contact form.</p>
      <p>To report a security concern about this website, email anontechsupport@gmail.com.</p>
    </>
  ),
  terms: (
    <>
      <p>The information on this website is a general description of our services and is not a binding offer.</p>
      <p>Scope, pricing, service hours and any other terms are agreed with you before work begins.</p>
    </>
  )
};

const Footer = () => {
  const [modalConfig, setModalConfig] = useState({ isOpen: false, title: '', content: null });

  const openLegal = (title, type) => (e) => {
    e.preventDefault();
    const content = legalContent[type];
    
    setModalConfig({ isOpen: true, title, content });
  };

  return (
    <footer className="footer-main">
      <div className="nx-container">
        <div className="footer-sitemap">
          <div className="footer-col brand-info">
            <h2 className="footer-logo">AnonTech <span>Solutions</span></h2>
            <p className="brand-text">Empowering SMBs with enterprise-grade technology solutions.</p>
            <div className="social-links-row">
              <a href="https://www.facebook.com/profile.php?id=61590696872045" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
              <a href="https://wa.me/254740746138" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#support-plans">Managed IT Plans</a></li>
              <li><a href="#faqs">FAQs</a></li>
              <li><a href="mailto:anontechsupport@gmail.com?subject=Career%20Inquiry">Careers</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#" onClick={openLegal('Terms of Service', 'terms')}>Terms</a></li>
              <li><a href="#" onClick={openLegal('Privacy Policy', 'privacy')}>Privacy</a></li>
              <li><a href="#" onClick={openLegal('Security', 'security')}>Security</a></li>
              <li><a href="#" onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(new Event('open-cookie-settings'));
              }}>Cookie settings</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Technical</h4>
            <ul>
              <li><a href="mailto:anontechsupport@gmail.com">Support Email</a></li>
              <li><a href="#contact">Contact Support</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Solutions</h4>
            <ul>
              <li><a href="#services">Hardware Sales</a></li>
              <li><a href="#services">Managed IT</a></li>
              <li><a href="#services">Cybersecurity</a></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom-bar">
          <p>&copy; {new Date().getFullYear()} AnonTech Solutions. All rights reserved.</p>
        </div>
      </div>

      <LegalModal 
        isOpen={modalConfig.isOpen} 
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        title={modalConfig.title}
        content={modalConfig.content}
      />
    </footer>
  );
};

export default Footer;