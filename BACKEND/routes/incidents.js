const express = require('express');
const router = express.Router();

// Mock data for immediate usage without DB
let incidents = [
    { id: 1, type: 'Flood', location: 'Sector 45', severity: 'Critical', description: 'Heavy waterlogging reaching 3 feet.', status: 'Active', timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 2, type: 'Fire', location: 'Industrial Park', severity: 'High', description: 'Warehouse fire, emergency services on site.', status: 'Active', timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 3, type: 'Earthquake', location: 'City Center', severity: 'Warning', description: 'Magnitude 4.2 tremor felt. Checking for damages.', status: 'Monitoring', timestamp: new Date(Date.now() - 14400000).toISOString() }
];

// GET all incidents
router.get('/', (req, res) => {
    res.json(incidents);
});

// POST new incident
router.post('/', (req, res) => {
    const { type, location, severity, description } = req.body;
    
    if(!type || !location || !severity) {
        return res.status(400).json({ error: 'Please provide type, location, and severity' });
    }

    const newIncident = {
        id: incidents.length + 1,
        type,
        location,
        severity,
        description,
        status: 'Active',
        timestamp: new Date().toISOString()
    };
    
    incidents.unshift(newIncident);
    res.status(201).json(newIncident);
});

module.exports = router;
