import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ShieldAlert, Map, FileWarning, HelpCircle, Globe } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const { t, toggleLanguage, language } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { path: '/', label: t('appTitle'), icon: <ShieldAlert size={20} /> },
    { path: '/dashboard', label: t('dashboard'), icon: <Map size={20} /> },
    { path: '/report', label: t('reportIncident'), icon: <FileWarning size={20} /> },
    { path: '/resources', label: t('resources'), icon: <HelpCircle size={20} /> },
  ];

  return (
    <nav className="navbar glass-panel">
      <div className="nav-brand">
        <Link to="/" className="brand-link">
          <ShieldAlert className="brand-icon" size={28} />
          <span>{t('appTitle')}</span>
        </Link>
      </div>
      
      <div className="nav-links">
        {navLinks.slice(1).map(link => (
          <Link 
            key={link.path} 
            to={link.path} 
            className={`nav-item ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}
      </div>

      <div className="nav-actions">
        <button onClick={toggleLanguage} className="btn btn-outline lang-btn">
          <Globe size={18} />
          {t('languageToggle')}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
