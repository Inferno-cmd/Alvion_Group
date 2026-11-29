import { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import { FaBars, FaTimes, FaSearch } from 'react-icons/fa';

const Navbar = () => {
  const [isSticky, setIsSticky] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 50);
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleEscape);
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const submitSearch = () => {
    const query = searchQuery.toLowerCase().trim();
    const sectionMap = {
      home: 'hero',
      solution: 'solutions',
      solutions: 'solutions',
      about: 'about',
      product: 'services',
      products: 'services',
      service: 'services',
      services: 'services',
      plans: 'support-plans',
      'support plans': 'support-plans',
      faq: 'faqs',
      faqs: 'faqs',
      testimonial: 'testimonial',
      testimonials: 'testimonial',
      contact: 'contact',
      feedback: 'contact',
      email: 'contact'
    };

    const targetId = sectionMap[query] || query;
    const element = document.getElementById(targetId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setSearchQuery("");
      closeMenu();
    } else {
      alert("Section not found. Try 'Solutions' or 'Contact'.");
    }
  };

  const handleSearch = (event) => {
    if (event.key === 'Enter') submitSearch();
  };

  return (
    <nav className={`nx-navbar ${isSticky ? 'nx-sticky' : ''}`}>
      <div className="nx-container">
        
        <a href="#hero" className="nx-logo-wrapper" aria-label="AnonTech Solutions home" onClick={closeMenu}>
          <span className="nx-logo-mark" aria-hidden="true">
            <img src={logo} alt="" className="nx-logo-image" />
          </span>
          <span className="nx-logo-wordmark" aria-hidden="true">
            <span className="nx-logo-name">Anon<span>Tech</span></span>
            <span className="nx-logo-subtitle">SOLUTIONS</span>
          </span>
        </a>

        {isMenuOpen && <div className="nx-nav-overlay" onClick={closeMenu}></div>}

        <ul className={`nx-nav-links ${isMenuOpen ? 'nx-open' : ''}`}>
          <li className="nx-close-menu" onClick={closeMenu} role="button" tabIndex={0} aria-label="Close menu" onKeyDown={(event) => event.key === 'Enter' && closeMenu()}>
            <FaTimes />
          </li>
          
          <li className="nx-search-item">
            <div className="nx-search-box">
              <input 
                type="text" 
                placeholder="Search..." 
                aria-label="Search page"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
              />
              <button type="button" className="nx-search-button" onClick={submitSearch} aria-label="Search">
                <FaSearch className="nx-search-icon" />
              </button>
            </div>
          </li>
          
          <li><a href="#hero" onClick={closeMenu}>Home</a></li>
          <li><a href="#solutions" onClick={closeMenu}>Our Solution</a></li>
          <li><a href="#about" onClick={closeMenu}>About us</a></li>
          <li><a href="#services" onClick={closeMenu}>Products & services</a></li>
          <li><a href="#testimonial" onClick={closeMenu}>Testimonial</a></li>
          <li className="nx-cta-li">
            <a href="#contact" onClick={closeMenu} className="nx-btn">Contact Us</a>
          </li>
        </ul>

        <button type="button" className="nx-menu-toggle" onClick={toggleMenu} aria-label="Open menu" aria-expanded={isMenuOpen}>
          <FaBars />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;