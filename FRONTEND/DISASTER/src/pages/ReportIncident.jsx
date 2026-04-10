import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Send, AlertTriangle } from 'lucide-react';
import './ReportIncident.css';

const ReportIncident = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    type: 'Flood',
    location: '',
    severity: 'High',
    description: '',
    name: '',
    contact: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Call backend API
    fetch('http://localhost:5000/api/incidents', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
    .then(res => res.json())
    .then(data => {
      setIsSubmitting(false);
      navigate('/dashboard'); // redirect to dashboard on success
    })
    .catch(err => {
      console.error(err);
      setIsSubmitting(false);
      alert('Failed to report incident. Please try again.');
    });
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="form-wrapper glass-panel">
        <div className="form-header">
          <AlertTriangle className="warning-icon" size={32} />
          <h2>{t('reportIncident')}</h2>
          <p>Please provide accurate details to help emergency responders.</p>
        </div>

        <form onSubmit={handleSubmit} className="incident-form">
          <div className="form-row">
            <div className="form-group">
              <label>{t('type')} *</label>
              <select name="type" value={formData.type} onChange={handleChange} required>
                <option value="Flood">Flood</option>
                <option value="Fire">Fire</option>
                <option value="Earthquake">Earthquake</option>
                <option value="Medical">Medical Emergency</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>{t('severity')} *</label>
              <select name="severity" value={formData.severity} onChange={handleChange} required>
                <option value="Critical">Critical (Life Threatening)</option>
                <option value="High">High (Major Damage)</option>
                <option value="Warning">Warning (Precautionary)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>{t('location')} *</label>
            <input 
              type="text" 
              name="location" 
              placeholder="E.g., Sector 4, Main Road" 
              value={formData.location} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>{t('description')}</label>
            <textarea 
              name="description" 
              rows="4" 
              placeholder="Describe the situation..." 
              value={formData.description} 
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>{t('name')}</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>{t('contact')}</label>
              <input type="tel" name="contact" value={formData.contact} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-danger submit-btn" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : t('submit')}
            {!isSubmitting && <Send size={18} />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReportIncident;
