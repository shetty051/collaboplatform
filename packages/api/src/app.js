const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

// Route files
const authRoutes = require('./routes/auth.routes');
const storyRoutes = require('./routes/story.routes');
const analyticsRoutes = require('./routes/analytics.routes');
const authorRoutes = require('./routes/author.routes');
const collaborationRoutes = require('./routes/collaboration.routes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
const allowedOrigins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : '*';
app.use(cors({ origin: allowedOrigins }));

// Mount routers
app.use('/api/auth', authRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/authors', authorRoutes);
app.use('/api/collaboration', collaborationRoutes);

// Error handler middleware
app.use(errorHandler);

module.exports = app;
