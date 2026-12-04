import './Partners.css';

import hpLogo from '../../assets/Hp logo.png';
import lenovoLogo from '../../assets/Lenovo logo.png';
import dellLogo from '../../assets/Dell logo.png';
import ciscoLogo from '../../assets/Cisco logo.png';
import epsonLogo from '../../assets/Epson logo.png';
import microsoftLogo from '../../assets/Microsoft logo.png';
import apcLogo from '../../assets/APC logo.png';
import kyoceraLogo from '../../assets/Kyocera logo.png';

const Partners = () => {
    const partners = [
    { name: "HP", img: hpLogo },
    { name: "Lenovo", img: lenovoLogo },
    { name: "Dell", img: dellLogo },
    { name: "Cisco", img: ciscoLogo },
    { name: "Epson", img: epsonLogo },
    { name: "Microsoft", img: microsoftLogo },
    { name: "APC", img: apcLogo },
    { name: "Kyocera", img: kyoceraLogo }
  ];

  return (
    <section className="partners-section">
      <div className="partners-intro">
        <h4 className="partners-overline">// BRANDS & TECHNOLOGIES</h4>
        <h2 className="partners-title">Brands We Can Work With</h2>
        <p className="partners-text">
          We can help you choose from products and technologies by these manufacturers,
          based on your requirements, compatibility, and availability.
        </p>
      </div>

      <div className="brand-marquee">
        <div className="brand-track">
          {[false, true].map((isCopy) => (
            <ul className="brand-list" aria-hidden={isCopy || undefined} key={String(isCopy)}>
              {partners.map((partner) => (
                <li className="brand-chip" key={partner.name}>
                  <img src={partner.img} alt={isCopy ? '' : `${partner.name} logo`} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;