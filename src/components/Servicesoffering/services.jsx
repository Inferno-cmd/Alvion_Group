import './ServiceOfferings.css';

const services = [
  {
    title: 'Web & Design',
    summary: 'Websites, management systems and visuals that help your business grow.',
    tags: ['Websites', 'Systems', 'Graphic design', 'Digital marketing', 'Business support']
  },
  {
    title: 'Hardware & Networks',
    summary: 'We supply and set up the equipment your office runs on.',
    tags: ['Computers', 'Networking', 'CCTV', 'Printers', 'UPS', 'Server rooms']
  },
  {
    title: 'Technical Support',
    summary: 'Fixes, upgrades and servicing to keep your devices working.',
    tags: ['Troubleshooting', 'Upgrades', 'Cleaning', 'Malware checks', 'Remote helpdesk']
  },
  {
    title: 'Cloud & Security',
    summary: 'Email, backup and protection for your accounts and data.',
    tags: ['Microsoft 365', 'Google Workspace', 'Email migration', 'Backup', 'MFA', 'Security reviews']
  }
];

const ServiceOfferings = () => (
  <section className="services-offerings-section" id="services">
    <div className="services-header">
      <span className="overline">// PRODUCTS & SERVICES</span>
      <h2 className="main-title">What We Do</h2>
      <p className="services-subtitle">Four areas, one team to call.</p>
    </div>

    <div className="service-grid">
      {services.map((service) => (
        <article className="service-card" key={service.title}>
          <h3>{service.title}</h3>
          <p>{service.summary}</p>
          <ul className="service-tags">
            {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </article>
      ))}
    </div>

    <a className="services-cta" href="#contact">
      Ask for a quote
    </a>
  </section>
);

export default ServiceOfferings;
