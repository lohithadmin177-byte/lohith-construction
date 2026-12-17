import { useState } from 'react';
import {
  SERVICE_AREAS,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
} from '../constants/siteData';

export default function DiscoveryHub() {
  const [activeTab, setActiveTab] = useState('estimate');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [plotLocation, setPlotLocation] = useState('');
  const [plotSize, setPlotSize] = useState('');
  const [feedback, setFeedback] = useState(null);

  const handleEstimateSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !plotLocation.trim() || !plotSize.trim()) {
      setFeedback({
        type: 'error',
        text: 'Please fill in Full Name, Phone Number, Plot Location, and Plot Size to generate your WhatsApp estimate.',
      });
      return;
    }

    const message = `Hi Lohith Construction, I would like a structural estimate:\nName: ${fullName.trim()}\nPhone: ${phone.trim()}\nPlot Location: ${plotLocation.trim()}\nPlot Size: ${plotSize.trim()} Sq.Ft`;
    const waHref = `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
    window.open(waHref, '_blank', 'noopener,noreferrer');
    setFeedback({
      type: 'success',
      text: `Estimate request prepared for WhatsApp (${WHATSAPP_NUMBER_DISPLAY}).`,
      href: waHref,
    });
  };

  return (
    <section className="section section-even discovery-hub" id="connect">
      <div className="container">
        <div className="dh-header">
          <h2 className="section-title">Initiate Your Project</h2>
        </div>

        <div className="dh-glass-panel">
          <div className="dh-toggle-switch">
            <button
              type="button"
              className={`toggle-btn ${activeTab === 'estimate' ? 'active' : ''}`}
              onClick={() => setActiveTab('estimate')}
            >
              Get Digital Estimate
            </button>
            <button
              type="button"
              className={`toggle-btn ${activeTab === 'headquarters' ? 'active' : ''}`}
              onClick={() => setActiveTab('headquarters')}
            >
              Visit Headquarters
            </button>
          </div>

          <div className="dh-content-area">
            {activeTab === 'estimate' ? (
              <form className="dh-form" onSubmit={handleEstimateSubmit} noValidate>
                <div className="form-grid">
                  <div className="input-group">
                    <label htmlFor="dh-full-name">Full Name</label>
                    <input
                      id="dh-full-name"
                      type="text"
                      className="tn-input"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="dh-phone">Phone Number</label>
                    <input
                      id="dh-phone"
                      type="tel"
                      className="tn-input"
                      placeholder="+91"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="dh-location">Plot Location (City/Area)</label>
                    <input
                      id="dh-location"
                      type="text"
                      className="tn-input"
                      placeholder="e.g. OMR, Chennai"
                      value={plotLocation}
                      onChange={(e) => setPlotLocation(e.target.value)}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="dh-size">Plot Size (Sq.Ft)</label>
                    <input
                      id="dh-size"
                      type="number"
                      className="tn-input"
                      placeholder="e.g. 2400"
                      value={plotSize}
                      onChange={(e) => setPlotSize(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn btn-gold btn-full">
                    Generate Structural Estimate
                  </button>
                </div>

                {feedback && (
                  <p className={`dh-form-feedback ${feedback.type === 'error' ? 'error' : ''}`}>
                    {feedback.text}{' '}
                    {feedback.href && (
                      <a
                        href={feedback.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ textDecoration: 'underline' }}
                      >
                        Open WhatsApp Chat
                      </a>
                    )}
                  </p>
                )}
              </form>
            ) : (
              <div className="dh-hq">
                <div className="hq-details">
                  <h3 className="hq-title">Corporate Office</h3>
                  <p className="hq-address">
                    42, Tech-Noir Boulevard,
                    <br />
                    OMR Phase 1, Chennai,
                    <br />
                    Tamil Nadu 600119
                  </p>
                  <div className="hq-contact">
                    <div className="hq-contact-item">
                      <span className="hq-label">WhatsApp / Direct Line:</span>
                      <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hq-value"
                      >
                        {WHATSAPP_NUMBER_DISPLAY}
                      </a>
                    </div>
                    <div className="hq-contact-item">
                      <span className="hq-label">Email:</span>
                      <a href="mailto:engineering@lohith.com" className="hq-value">
                        engineering@lohith.com
                      </a>
                    </div>
                    <div className="hq-contact-item">
                      <span className="hq-label">Chennai Service Areas:</span>
                      <span className="hq-value">{SERVICE_AREAS.join(' • ')}</span>
                    </div>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=12.987654,80.223456"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    Get Directions
                  </a>
                </div>
                <div className="hq-map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.653456789!2d80.223456!3d12.987654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU5JzE1LjYiTiA4MMKwMTMnMjQuNCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Google Maps"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
