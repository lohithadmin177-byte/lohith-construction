import { useState } from 'react';
import { ENGINEERING_TABS } from '../constants/siteData';

export default function QualityTerminal() {
  const [activeTab, setActiveTab] = useState(0);
  const current = ENGINEERING_TABS[activeTab];

  return (
    <section className="section section-odd quality-terminal" id="engineering">
      <div className="container qt-container">
        <div className="qt-header">
          <h2 className="section-title">ENGINEERING STANDARDS</h2>
          <p className="qt-subtitle">
            Explore the structural integrity and premium material specifications embedded at every
            layer of a Lohith build.
          </p>
        </div>

        <div className="qt-dashboard">
          <div className="qt-sidebar">
            {ENGINEERING_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                className={`qt-tab ${activeTab === idx ? 'active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                <div className="tab-progress">
                  <div className="progress-line" />
                </div>
                <span className="tab-title">{tab.title}</span>
              </button>
            ))}
          </div>

          <div className="qt-viewer">
            <div className="viewer-header">
              <h3>{current.title}</h3>
              <span className="status-badge">VERIFIED STANDARD</span>
            </div>
            <div className="viewer-content">
              {current.specs.map((spec) => (
                <div key={spec.label} className="spec-row">
                  <div className="spec-label">{spec.label}</div>
                  <div className="spec-value">{spec.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
