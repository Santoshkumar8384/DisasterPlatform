import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, AlertCircle, Clock } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { t } = useLanguage();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/incidents')
      .then(res => res.json())
      .then(data => {
        setIncidents(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch incidents", err);
        setLoading(false);
      });
  }, []);

  const getSeverityClass = (sev) => {
    switch (sev.toLowerCase()) {
      case 'critical': return 'severity-critical';
      case 'high': return 'severity-high';
      default: return 'severity-warning';
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="dashboard-header">
        <h1>{t('dashboard')}</h1>
        <p className="text-secondary">Live updates of reported disasters and emergencies.</p>
      </div>

      <div className="dashboard-grid">
        {/* Map Placeholder */}
        <div className="map-container glass-panel">
          <div className="map-placeholder">
            <MapPin size={48} className="map-icon" />
            <p>Interactive Map</p>
            <span className="small-text">(Map integration available in full version)</span>
          </div>
        </div>

        {/* Incidents List */}
        <div className="incidents-panel glass-panel">
          <h2>{t('activeIncidents')}</h2>
          
          <div className="incidents-list">
            {loading ? (
              <p>{t('loading')}</p>
            ) : incidents.length === 0 ? (
              <p>{t('noIncidents')}</p>
            ) : (
              incidents.map(inc => (
                <div key={inc.id} className="incident-card">
                  <div className="incident-header">
                    <span className={`severity-badge ${getSeverityClass(inc.severity)}`}>
                      <AlertCircle size={14} />
                      {inc.severity}
                    </span>
                    <span className="time-badge">
                      <Clock size={14} />
                      {new Date(inc.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <h3>{inc.type}</h3>
                  <div className="incident-location">
                    <MapPin size={16} />
                    <span>{inc.location}</span>
                  </div>
                  <p className="incident-desc">{inc.description}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
