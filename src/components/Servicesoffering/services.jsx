import { useState } from 'react';
import './ServiceOfferings.css';
import { FaHdd, FaTools, FaHeadset, FaCloud } from 'react-icons/fa';

const ServiceOfferings = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const pillars = [
    { title: "WEB DEVELOPMENT & GRAPHIC DESIGN",
      icon: <FaTools />,
      items: [
        "Website Development and Maintenance",
        "Graphic Designs",
        "Management Systems Designs and Development", 
        "Digital marketing",
        "Business support and development"
      ]
    },
    {
      title: "SALES, HARDWARE & FIELD SERVICES",
      icon: <FaHdd />,
      items: [
        "Desktops, Laptops, Peripherals & Accessories",
        "Networking (Routers / Switches)",
        "UPS & Power Protection",
        "CCTV & Security Systems",
        "Printer & Copier Networking",
        "Server Room Setup"
      ]
    },
     {
      title: "TECHNICAL SUPPORT",
      icon: <FaHeadset />,
      items: [
        "OS & Software installation and Troubleshooting",
        "Systems updates and upgrades",
        "Thermal Cleaning & Servicing",
        "Virus & Malware and system security audit",
        "Remote Helpdesk (MSP)"
      ]
    },
    {
      title: "CLOUD, BACKUP & SECURITY",
      icon: <FaCloud />,
      items: [
        "Microsoft 365 and Google Workspace setup",
        "Business email and domain migration",
        "Backup and recovery planning",
        "Multi-factor authentication setup",
        "Endpoint and email security options",
        "Security reviews and recommendations"
      ]
    }
  ];
  const selectedCategory = activeCategory === null ? null : pillars[activeCategory];

  return (
    <section className="services-offerings-section" id="services">
      <div className="services-header">
        <span className="overline">// PRODUCTS & SERVICES</span>
        <h2 className="main-title">Pillars of Delivery</h2>
        <p className="services-subtitle">
          Comprehensive enterprise technology solutions tailored to keep your business running at peak performance.
        </p>
      </div>

      <div className="service-explorer">
        <div className="service-category-nav" role="group" aria-label="Product and service categories">
          {pillars.map((pillar, index) => (
            <button
              key={pillar.title}
              type="button"
              className="service-category-button"
              aria-expanded={activeCategory === index}
              aria-controls="service-detail"
              onMouseEnter={() => setActiveCategory(index)}
              onMouseLeave={() => setActiveCategory((current) => current === index ? null : current)}
              onClick={() => setActiveCategory(index)}
            >
              <span className="service-category-icon" aria-hidden="true">{pillar.icon}</span>
              <span className="service-category-title">{pillar.title}</span>
              <span className="service-category-number" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
            </button>
          ))}
        </div>

        <div className="service-detail" id="service-detail" aria-live="polite" hidden={!selectedCategory}>
          {selectedCategory && (
            <>
              <div className="service-detail-heading">
                <span className="service-detail-icon" aria-hidden="true">{selectedCategory.icon}</span>
                <h3>{selectedCategory.title}</h3>
              </div>
              <ul className="service-detail-list">
                {selectedCategory.items.map((item) => (
                  <li key={item}>
                    <span className="service-item-mark" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default ServiceOfferings;