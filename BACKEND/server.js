const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const incidentRoutes = require('./routes/incidents');
const resourceRoutes = require('./routes/resources');

app.use('/api/incidents', incidentRoutes);
app.use('/api/resources', resourceRoutes);

app.get('/', (req, res) => {
    res.send('Disaster Platform API is running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
