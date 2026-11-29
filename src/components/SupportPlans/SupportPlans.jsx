import './SupportPlans.css';
import { FaHeadset, FaShieldAlt, FaSyncAlt } from 'react-icons/fa';

const plans = [
  {
    title: 'Support Essentials',
    description: 'Practical help for everyday device and software issues.',
    icon: <FaHeadset aria-hidden="true" />,
    items: ['Remote troubleshooting', 'Device setup and maintenance', 'Operating system and software support']
  },
  {
    title: 'Managed IT',
    description: 'Ongoing care to help keep your team and systems running smoothly.',
    icon: <FaSyncAlt aria-hidden="true" />,
    items: ['Planned maintenance and updates', 'IT asset and vendor coordination', 'Regular infrastructure health checks']
  },
  {
    title: 'Security & Recovery',
    description: 'Build a stronger foundation for protecting business data and services.',
    icon: <FaShieldAlt aria-hidden="true" />,
    items: ['Security review and recommendations', 'Backup and recovery planning', 'Email and endpoint protection options']
  }
];

const SupportPlans = () => (
  <section className="support-plans-section" id="support-plans">
    <div className="support-plans-container">
      <header className="support-plans-header">
        <span className="overline">// SUPPORT OPTIONS</span>
        <h2>IT support shaped around your business</h2>
        <p>Start with a one-time request or discuss ongoing support. We’ll confirm scope, service hours, and pricing with you before work begins.</p>
      </header>

      <div className="support-plans-grid">
        {plans.map((plan) => (
          <article className="support-plan-card" key={plan.title}>
            <div className="support-plan-icon">{plan.icon}</div>
            <h3>{plan.title}</h3>
            <p>{plan.description}</p>
            <ul>
              {plan.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href="#contact" className="support-plan-link">Request a quote</a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SupportPlans;
