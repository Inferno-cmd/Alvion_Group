import { useEffect, useState } from 'react';
import { FaChevronDown, FaCommentDots, FaTimes, FaWhatsapp } from 'react-icons/fa';
import './CustomerCare.css';

const whatsappLink = `https://wa.me/254740746138?text=${encodeURIComponent('Hello AnonTech, I need help with ')}`;
const tabs = ['Home', 'Messages', 'Help'];

const CustomerCare = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState('Home');

  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && setIsOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  const close = () => setIsOpen(false);

  const row = (title, text, props) => (
    <a className="care-row" onClick={close} {...props}>
      <span>
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
      <b aria-hidden="true">›</b>
    </a>
  );

  const whatsappRow = row('Chat with us', 'Talk to our team on WhatsApp', {
    href: whatsappLink, target: '_blank', rel: 'noopener noreferrer'
  });

  return (
    <div className="care">
      {isOpen && (
        <section className="care-panel" id="care-panel" aria-label="Customer care">
          <header className="care-header">
            <button type="button" className="care-close" onClick={close} aria-label="Close">
              <FaTimes />
            </button>
            <p>Hi there</p>
            <h2>How can we help?</h2>
          </header>

          <div className="care-body">
            {tab === 'Home' && (
              <>
                <div className="care-card">
                  <h3>AI Assistant <em>Coming soon</em></h3>
                  <p>Instant answers about our services. We are still planning it.</p>
                  {whatsappRow}
                </div>
                <div className="care-card">
                  <h3>Resources for you</h3>
                  {row('Our services', 'See what we do', { href: '#services' })}
                  {row('Support plans', 'Compare the options', { href: '#support-plans' })}
                </div>
              </>
            )}

            {tab === 'Messages' && (
              <div className="care-card">
                <h3>Messages</h3>
                <p>In-site messaging is not available yet. Reach us here instead.</p>
                {whatsappRow}
                {row('Send a message', 'Use our contact form', { href: '#contact' })}
              </div>
            )}

            {tab === 'Help' && (
              <div className="care-card">
                <h3>Help</h3>
                {row('FAQs', 'Answers to common questions', { href: '#faqs' })}
                {row('Call us', '+254 740 746 138', { href: 'tel:+254740746138' })}
                {row('Email us', 'anontechsupport@gmail.com', { href: 'mailto:anontechsupport@gmail.com' })}
              </div>
            )}
          </div>

          <nav className="care-tabs" aria-label="Customer care sections">
            {tabs.map((name) => (
              <button type="button" key={name} aria-pressed={tab === name} onClick={() => setTab(name)}>
                {name}
              </button>
            ))}
          </nav>
        </section>
      )}

      <div className="care-whatsapp-line">
        {!isOpen && <span className="care-label">Need help? Chat on WhatsApp</span>}
        <a className="care-round care-whatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <FaWhatsapp />
        </a>
      </div>

      <button
        type="button"
        className="care-round care-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="care-panel"
        aria-label={isOpen ? 'Close customer care' : 'Open customer care'}
      >
        {isOpen ? <FaChevronDown /> : <FaCommentDots />}
      </button>
    </div>
  );
};

export default CustomerCare;
