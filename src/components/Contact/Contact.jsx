import { useEffect, useRef } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import './contact.css'; 

const Contact = () => {
  const [state, handleSubmit] = useForm("xjgdwovg");
  const formRef = useRef(null);

  useEffect(() => {
    if (state.succeeded) formRef.current?.reset();
  }, [state.succeeded]);

  return (
    <section className="contact-section" id="contact">
      <div className="nx-container">
        <div className="contact-card">
          
          <div className="contact-aside">
            <span className="overline">// CONTACT US</span>
            <h2 className="contact-title">Ready to Upgrade Your Technology?</h2>
            <p className="contact-subtext">
              Reach out today for a free consultation. Our engineers are ready to 
              help you build a more secure and efficient infrastructure.
            </p>
            
            <div className="contact-item-list">
              <a href="tel:+254740746138" className="contact-clickable-wrapper">
                <div className="contact-item">
                  <div className="contact-text">
                    <h4>CALL US</h4>
                    <p>+254 740 746 138</p>
                  </div>
                </div>
              </a>
              <a href="mailto:anontechsupport@gmail.com?subject=Inquiry%20from%20AnonTech%20Website" className="contact-clickable-wrapper">
                <div className="contact-item">
                  <div className="contact-text">
                    <h4>EMAIL US</h4>
                    <p>anontechsupport@gmail.com</p>
                  </div>
                </div>
              </a>
             <a 
                href="https://www.google.com/maps/search/?api=1&query=Nairobi,+Kenya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="contact-clickable-wrapper"
              >
                <div className="contact-item">
                  <div className="contact-text">
                    <h4>VISIT US</h4>
                    <p>Nairobi, Kenya</p>
                  </div>
                </div>
              </a>
            </div>
          </div>

          <div className="contact-main">
            <form ref={formRef} onSubmit={handleSubmit} className="nx-form">
              <div className="form-fields-row">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input id="name" type="text" name="name" placeholder="John Doe" required />
                <ValidationError prefix="Name" field="name" errors={state.errors} />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" name="email" placeholder="you@company.com" autoComplete="email" required />
                <ValidationError prefix="Email" field="email" errors={state.errors} />
              </div>
              </div>

              <div className="form-fields-row">
                <div className="form-group">
                  <label htmlFor="company">Company (optional)</label>
                  <input id="company" type="text" name="company" placeholder="Your organization" autoComplete="organization" />
                  <ValidationError prefix="Company" field="company" errors={state.errors} />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone number (optional)</label>
                  <input id="phone" type="tel" name="phone" placeholder="+254 ..." autoComplete="tel" />
                  <ValidationError prefix="Phone" field="phone" errors={state.errors} />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="service">What can we help with?</label>
                <select id="service" name="service" required defaultValue="">
                  <option value="" disabled>Select a service</option>
                  <option value="Managed IT and helpdesk support">Managed IT and helpdesk support</option>
                  <option value="Backup and recovery">Backup and recovery</option>
                  <option value="Microsoft 365 or Google Workspace">Microsoft 365 or Google Workspace</option>
                  <option value="Cybersecurity review and protection">Cybersecurity review and protection</option>
                  <option value="Networking and Wi-Fi">Networking and Wi-Fi</option>
                  <option value="Hardware procurement and setup">Hardware procurement and setup</option>
                  <option value="Website development and maintenance">Website development and maintenance</option>
                  <option value="CCTV and security systems">CCTV and security systems</option>
                  <option value="Other">Other</option>
                </select>
                <ValidationError prefix="Service" field="service" errors={state.errors} />
              </div>

              <div className="form-fields-row">
                <div className="form-group">
                  <label htmlFor="timeline">When do you need help?</label>
                  <select id="timeline" name="timeline" defaultValue="">
                    <option value="">Choose a timeframe</option>
                    <option value="As soon as possible">As soon as possible</option>
                    <option value="Within a month">Within a month</option>
                    <option value="Planning ahead">Planning ahead</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="preferred-contact">Preferred contact</label>
                  <select id="preferred-contact" name="preferred_contact" defaultValue="Email">
                    <option value="Email">Email</option>
                    <option value="Phone">Phone</option>
                    <option value="WhatsApp">WhatsApp</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell us about your business, current setup, and what you need..." required></textarea>
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>

              <ValidationError className="status-msg error" errors={state.errors} />

              <button type="submit" className="form-submit-btn" disabled={state.submitting}>
                {state.submitting ? "Sending..." : "Send Message"}
              </button>

              {state.succeeded && (
                <p className="status-msg success" role="status">Thanks — your request has been submitted.</p>
              )}
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;