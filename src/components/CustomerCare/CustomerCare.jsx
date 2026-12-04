import './CustomerCare.css';

const whatsappLink = `https://wa.me/254740746138?text=${encodeURIComponent('Hello AnonTech, I need help with ')}`;

const CustomerCare = () => (
  <details className="care">
    <summary>
      <span className="care-dot" aria-hidden="true" />
      Customer Care
    </summary>
    <div className="care-panel">
      <p>How would you like to reach us?</p>
      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
        <strong>WhatsApp</strong>
        <span>Send us a message</span>
      </a>
      <a href="tel:+254740746138">
        <strong>Call</strong>
        <span>+254 740 746 138</span>
      </a>
      <a href="mailto:anontechsupport@gmail.com?subject=Support%20request">
        <strong>Email</strong>
        <span>anontechsupport@gmail.com</span>
      </a>
    </div>
  </details>
);

export default CustomerCare;
