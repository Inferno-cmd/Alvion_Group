import './FAQs.css';

const questions = [
  {
    question: 'What services can AnonTech help with?',
    answer: 'We provide business IT support, hardware procurement, networking and security systems, website development, and ongoing technology maintenance.'
  },
  {
    question: 'How do I get a quote?',
    answer: 'Send us a request with your business and project details. We’ll review your needs, clarify the scope, and discuss a quote before any work begins.'
  },
  {
    question: 'Do you provide remote and on-site support?',
    answer: 'Support arrangements depend on the issue and your location. We’re based in Nairobi; tell us where you’re located and we’ll confirm available options.'
  },
  {
    question: 'Can I request a one-time service instead of a support plan?',
    answer: 'Yes. You can enquire about a specific installation, repair, migration, or other project without requesting ongoing support.'
  },
  {
    question: 'How much does a managed IT plan cost?',
    answer: 'Pricing depends on your team size, systems, and the support scope you need. Contact us for a tailored quote; service hours and response expectations are agreed in advance.'
  },
  {
    question: 'Can you work with our existing equipment and software?',
    answer: 'We can review your current setup and recommend a suitable approach. Compatibility and available options depend on your devices, software, and vendors.'
  }
];

const columns = [questions.slice(0, 3), questions.slice(3)];

const FAQs = () => (
  <section className="faq-section" id="faqs">
    <header className="faq-header">
      <span className="overline">// FAQs</span>
      <h2>Questions? Let’s make it clear.</h2>
    </header>

    <div className="faq-columns">
      {columns.map((column) => (
        <div className="faq-list" key={column[0].question}>
          {column.map(({ question, answer }) => (
            <details className="faq-item" name="faq" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      ))}
    </div>

    <aside className="faq-contact">
      <div>
        <h3>Still have a question?</h3>
        <p>Tell us what you need help with and we’ll point you in the right direction.</p>
      </div>
      <a href="#contact">Contact us</a>
    </aside>
  </section>
);

export default FAQs;
