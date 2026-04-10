import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, Navigation, HeartHandshake } from 'lucide-react';
import './Resources.css';

const Resources = () => {
  const { t } = useLanguage();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/resources')
      .then(res => res.json())
      .then(data => {
        setResources(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="page-container animate-fade-in">
      <div className="resources-header">
        <HeartHandshake className="header-icon" size={48} />
        <h1>{t('resources')} & Contacts</h1>
        <p>Find nearby shelters, medical facilities, and emergency contacts.</p>
      </div>

      <div className="resources-grid">
        {loading ? (
          <p>{t('loading')}</p>
        ) : (
          resources.map(res => (
            <div key={res.id} className="resource-card glass-panel">
              <div className="resource-type-badge">{res.type}</div>
              <h3>{res.name}</h3>
              
              <div className="resource-details">
                <div className="detail-item">
                  <Navigation size={16} />
                  <span>{res.location}</span>
                </div>
                <div className="detail-item text-highlight">
                  <Phone size={16} />
                  <span>{res.contact}</span>
                </div>
                {res.capacity && (
                  <div className="detail-item">
                    <span>Capacity: {res.capacity} people</span>
                  </div>
                )}
              </div>
              
              <a href={`tel:${res.contact}`} className="btn btn-outline call-btn">
                <Phone size={16} /> Call Now
              </a>
            </div>
          ))
        )}
      </div>

      <div className="donation-panel glass-panel">
        <h2>Want to Help?</h2>
        <p>Donate to verified relief funds or register as a volunteer to assist affected communities.</p>
        <div className="donation-actions">
          <button className="btn btn-primary">Donate Now</button>
          <button className="btn btn-outline">Register as Volunteer</button>
        </div>
      </div>
    </div>
  );
};

export default Resources;
