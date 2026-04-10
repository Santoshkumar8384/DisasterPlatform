import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { AlertTriangle, Shield, PhoneCall } from 'lucide-react';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="home-container page-container animate-fade-in">
      <div className="hero-section text-center">
        <h1 className="hero-title">
          <span className="accent-text">ResQ</span> {t('homeTitle')}
        </h1>
        <p className="hero-subtitle">{t('homeSubtitle')}</p>
        
        <div className="hero-actions">
          <button onClick={() => navigate('/report')} className="btn btn-danger btn-large">
            <AlertTriangle size={24} />
            {t('reportIncident')}
          </button>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary btn-large">
            <Shield size={24} />
            {t('viewAlerts')}
          </button>
          <button onClick={() => navigate('/resources')} className="btn btn-outline btn-large">
            <PhoneCall size={24} />
            {t('findResources')}
          </button>
        </div>
      </div>

      <div className="features-grid">
        <div className="feature-card glass-panel">
          <div className="feature-icon bg-red"><AlertTriangle /></div>
          <h3>Real-time Alerts</h3>
          <p>Stay updated with critical incidents around you locally and nationally.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon bg-blue"><Shield /></div>
          <h3>Quick Reporting</h3>
          <p>Instantly report disasters like floods, fires, and earthquakes.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon bg-green"><PhoneCall /></div>
          <h3>Emergency Contacts</h3>
          <p>Access the directory of shelters, hospitals and relief resources.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
