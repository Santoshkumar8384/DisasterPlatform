import React, { createContext, useState, useContext } from 'react';

const translations = {
  en: {
    appTitle: "ResQ Platform",
    homeTitle: "Disaster Management & Relief",
    homeSubtitle: "Real-time updates, reporting, and emergency resources when you need them most.",
    reportIncident: "Report Incident",
    viewAlerts: "View Active Alerts",
    findResources: "Find Resources",
    dashboard: "Dashboard",
    resources: "Resources",
    recentAlerts: "Recent Alerts",
    type: "Type",
    location: "Location",
    severity: "Severity",
    submit: "Submit Request",
    name: "Name",
    contact: "Contact Number",
    description: "Description",
    languageToggle: "हिन्दी",
    activeIncidents: "Active Incidents",
    noIncidents: "No active incidents currently.",
    loading: "Loading..."
  },
  hi: {
    appTitle: "रेस्क्यू प्लेटफॉर्म",
    homeTitle: "आपदा प्रबंधन और राहत",
    homeSubtitle: "वास्तविक समय के अपडेट, रिपोर्टिंग और आपातकालीन संसाधन जब आपको उनकी सबसे अधिक आवश्यकता होती है।",
    reportIncident: "घटना की रिपोर्ट करें",
    viewAlerts: "सक्रिय अलर्ट देखें",
    findResources: "संसाधन खोजें",
    dashboard: "डैशबोर्ड",
    resources: "संसाधन",
    recentAlerts: "हाल के अलर्ट",
    type: "प्रकार",
    location: "स्थान",
    severity: "गंभीरता",
    submit: "अनुरोध सबमिट करें",
    name: "नाम",
    contact: "संपर्क नंबर",
    description: "विवरण",
    languageToggle: "English",
    activeIncidents: "सक्रिय घटनाएं",
    noIncidents: "वर्तमान में कोई सक्रिय घटना नहीं है।",
    loading: "लोड हो रहा है..."
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const t = (key) => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
