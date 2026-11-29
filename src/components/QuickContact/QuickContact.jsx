import { FaClipboardList } from 'react-icons/fa';
import './QuickContact.css';

const QuickContact = () => (
  <a className="quick-quote-button" href="#contact" aria-label="Get a quote — go to the contact form">
    <FaClipboardList aria-hidden="true" />
    <span>Get a Quote</span>
  </a>
);

export default QuickContact;
