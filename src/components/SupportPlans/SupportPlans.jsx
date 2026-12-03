import './SupportPlans.css';

const plans = [
  {
    title: 'Support Essentials',
    description: 'Practical help for everyday device and software issues.',
    items: ['Remote troubleshooting', 'Device setup and maintenance', 'Operating system and software support']
  },
  {
    title: 'Managed IT',
    description: 'Ongoing care to help keep your team and systems running smoothly.',
    items: ['Planned maintenance and updates', 'IT asset and vendor coordination', 'Regular infrastructure health checks']
  },
  {
    title: 'Security & Recovery',
    description: 'Build a stronger foundation for protecting business data and services.',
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

      <div className="support-plans-list">
        {plans.map((plan) => (
          <article className="support-plan-row" key={plan.title}>
            <div>
              <h3>{plan.title}</h3>
              <p>{plan.description}</p>
            </div>
            <ul>
              {plan.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href="#contact" aria-label={`Enquire about ${plan.title}`}>Enquire</a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SupportPlans;
