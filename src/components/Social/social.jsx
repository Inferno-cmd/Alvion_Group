import './social.css';

import { FaPhoneAlt, FaWhatsapp, FaFacebookF } from "react-icons/fa";

const Social = () => {
  return (
    <div className="social-sidebar">
      <a href="tel:+254740746138" className="social-icon phone"><FaPhoneAlt /></a>
      <a
        href="https://wa.me/254740746138"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AnonTech Solutions on WhatsApp"
        className="social-icon whatsapp"
      >
        <FaWhatsapp />
      </a>
      <a href="https://www.facebook.com/profile.php?id=61590696872045" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon facebook"><FaFacebookF /></a>
    </div>
  );
};

export default Social;