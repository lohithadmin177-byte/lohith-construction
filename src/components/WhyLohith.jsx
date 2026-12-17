import { VALUE_PROPOSITIONS } from '../constants/siteData';

export default function WhyLohith() {
  return (
    <section className="section section-slate why-lohith" id="values">
      <div className="container wl-container">
        <div className="wl-header">
          <div className="micro-label">✦ THE DIFFERENCE</div>
          <h2 className="section-title">Why Choose Lohith</h2>
        </div>

        <div className="wl-grid">
          {VALUE_PROPOSITIONS.map((item, idx) => (
            <div key={item.title} className="wl-card">
              <div className="card-number">0{idx + 1}</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
