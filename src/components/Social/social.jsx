import './social.css';

import { FaPhoneAlt, FaWhatsapp, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Social = () => {
  return (
    <div className="social-sidebar">
      <a href="tel:+254740746138" className="social-icon phone"><FaPhoneAlt /></a>
      <a
        href="https://wa.me/254707776399"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AnonTech Solutions on WhatsApp"
        className="social-icon whatsapp"
      >
        <FaWhatsapp />
      </a>
      <a href="https://www.facebook.com/profile.php?id=61590696872045" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-icon facebook"><FaFacebookF /></a>
      <a href="https://www.linkedin.com/company/alvion-consultancy-group/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="social-icon linkedin"><FaLinkedinIn /></a>
      <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X" className="social-icon twitter"><FaXTwitter /></a>
    </div>
  );
};

export default Social;