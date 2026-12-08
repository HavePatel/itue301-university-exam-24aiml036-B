require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const http = require('http');
const requestLogger = require('./middleware/requestLogger');
const authGuard = require('./middleware/authGuard');
const authorize = require('./middleware/authorize');
const parcelRoutes = require('./routes/parcelRoutes');
const hubRoutes = require('./routes/hubRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');
const { initNotificationListener } = require('./listeners/notificationListener');

const app = express();
const server = http.createServer(app);

app.use(requestLogger);
app.use((req, res, next) => {
  res.set('Access-Control-Allow-Origin', process.env.FRONTEND_ORIGIN || 'http://localhost:5173');
  res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.set('Access-Control-Allow-Methods', 'GET, POST, PATCH, OPTIONS');
  res.set('Access-Control-Expose-Headers', 'X-Cache');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/hubs', hubRoutes);
app.use('/api/v1/parcels', authGuard, parcelRoutes);

// 404 handler
app.use(notFound);
// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    initNotificationListener();
    server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log(err));

module.exports = { app, server };
