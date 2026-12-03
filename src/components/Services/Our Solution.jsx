import './Our Solution.css';

const steps = [
  { title: 'Consult', text: 'We assess your needs and plan a setup that can grow with you.' },
  { title: 'Procure', text: 'We help you choose and source hardware and software that fit your budget.' },
  { title: 'Deploy', text: 'We install, configure, cable and move your data across.' },
  { title: 'Manage', text: 'We maintain, patch and support, with service hours agreed in advance.' }
];

const OurSolution = () => (
  <section className="solutions-section" id="solutions">
    <div className="solutions-container">
      <div className="solutions-header">
        <span className="overline">// OUR SOLUTION</span>
        <h2 className="solutions-main-title">One Partner, Total Ownership.</h2>
        <p className="solutions-subtitle">
          We don't just sell boxes. We consult, procure, deploy and maintain your technology.
        </p>
      </div>

      <ol className="process-line">
        {steps.map((step, index) => (
          <li className="process-step" key={step.title}>
            <span className="process-number" aria-hidden="true">{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default OurSolution;
