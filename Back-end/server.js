const path = require('path');
const express = require('express');
const cors = require('cors');
require('./config/db'); // loads .env

const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());  
app.use(express.json({ limit: '100kb' }));

// API
app.use('/api', routes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));

// Serve the Front-end from the same server (open http://localhost:3000)
app.use(express.static(path.join(__dirname, '..', 'Front-end')));

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`KhmerStay running on http://localhost:${PORT}`);
});
