const express = require('express');
const router = express.Router();

let resources = [
    { id: 1, name: 'City Hospital', type: 'Medical', location: 'Downtown', contact: '+1-555-0199', available: true },
    { id: 2, name: 'Community Center Shelter', type: 'Shelter', location: 'Sector 4', contact: '+1-555-0188', available: true, capacity: 150 },
    { id: 3, name: 'Red Cross Relief Van', type: 'Food/Water', location: 'Mobile (Currently Sector 45)', contact: '+1-555-0177', available: true }
];

// GET all resources
router.get('/', (req, res) => {
    res.json(resources);
});

module.exports = router;
