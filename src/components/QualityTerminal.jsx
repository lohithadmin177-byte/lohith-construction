import { useState } from 'react';
import { OPTIMIZED_MEDIA } from '../constants/optimizedMedia';
import { ENGINEERING_TABS, PROCESS_STAGES } from '../constants/siteData';
import { useSectionReveal } from '../utils/useSectionReveal';

export default function QualityTerminal() {
  const [revealRef, isVisible] = useSectionReveal();
  const [activeStage, setActiveStage] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  const currentStage = PROCESS_STAGES[activeStage];
  const stageMedia = OPTIMIZED_MEDIA[currentStage.image];
  const currentTab = ENGINEERING_TABS[activeTab];

  return (
    <section
      className="arch-section arch-section--obsidian"
      id="engineering"
      aria-labelledby="engineering-heading"
    >
      <div
        ref={revealRef}
        className={`arch-container arch-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div style={{ maxWidth: '64ch' }}>
          <h2 id="engineering-heading" className="arch-display-title">
            Engineering Process &amp; Standards
          </h2>
          <p className="arch-lead-copy" style={{ marginTop: 14 }}>
            From initial site review to final handover, every build follows a structured civil
            engineering process managed by our in-house team.
          </p>
        </div>

        <div className="process-layout">
          <div className="process-rail" role="tablist" aria-label="Construction stages">
            {PROCESS_STAGES.map((stage, idx) => (
              <button
                key={stage.title}
                type="button"
                role="tab"
                aria-selected={activeStage === idx}
                className={`arch-stage-btn ${activeStage === idx ? 'active' : ''}`}
                onClick={() => setActiveStage(idx)}
              >
                <span>
                  <span className="stage-btn-title">{stage.title}</span>
                  <span className="stage-btn-hint">{stage.detail}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="process-dossier" role="tabpanel" aria-label={currentStage.title}>
            <div className="process-dossier-media">
              <img
                sizes="(max-width: 1100px) 92vw, 720px"
                srcSet={stageMedia ? stageMedia.srcSet : undefined}
                src={stageMedia ? stageMedia.src : currentStage.image}
                width={stageMedia?.width}
                height={stageMedia?.height}
                alt={currentStage.title}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="process-dossier-body">
              <h3 className="process-dossier-title">{currentStage.title}</h3>
              <p className="arch-lead-copy">{currentStage.summary}</p>
              <span className="process-dossier-detail">{currentStage.detail}</span>
            </div>
          </div>
        </div>

        <div className="standards-subgrid">
          <h3 className="arch-display-title" style={{ fontSize: 'clamp(1.55rem, 2.6vw, 2.15rem)' }}>
            Technical Specifications at Every Layer
          </h3>

          <div className="standards-tabs-bar" role="tablist" aria-label="Technical engineering layers">
            {ENGINEERING_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                className={`arch-tab-btn ${activeTab === idx ? 'active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                {tab.title}
              </button>
            ))}
          </div>

          <div className="standards-table">
            {currentTab.specs.map((spec) => (
              <div key={spec.label} className="standards-row">
                <div className="standards-row-label">{spec.label}</div>
                <div className="standards-row-value">{spec.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
