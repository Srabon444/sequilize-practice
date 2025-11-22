const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const { testConnection } = require('./src/config/connection');
const { errorHandler, notFoundHandler } = require('./src/middleware/errorHandler');

// Import routes
const userRoutes = require('./src/routes/users');
const postRoutes = require('./src/routes/posts');
const commentRoutes = require('./src/routes/comments');
const profileRoutes = require('./src/routes/profiles');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check route
app.get('/health', async (req, res) => {
  try {
    await testConnection();
    res.status(200).json({
      status: 'OK',
      message: 'Server and database are running',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: 'Database connection failed',
      error: error.message
    });
  }
});

// API routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/profiles', profileRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Sequelize + Express Practice API',
    version: '2.0.0',
    architecture: 'MVC with Services Layer',
    endpoints: {
      users: '/api/users',
      posts: '/api/posts',
      comments: '/api/comments',
      profiles: '/api/profiles',
      health: '/health'
    },
    structure: {
      controllers: 'Handle HTTP requests/responses',
      services: 'Business logic layer',
      models: 'Database models and associations',
      middleware: 'Error handling and validation'
    }
  });
});

// Error handling middleware
app.use(errorHandler);

// 404 handler  
app.use(notFoundHandler);

// Start server
const startServer = async () => {
  try {
    // Test database connection
    const isConnected = await testConnection();
    if (!isConnected) {
      throw new Error('Database connection failed');
    }

    // Start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📚 API Documentation: http://localhost:${PORT}/`);
      console.log(`🏥 Health Check: http://localhost:${PORT}/health`);
      console.log(`\n🏗️  Architecture: MVC with Services Layer`);
      console.log(`   📁 Controllers: Handle HTTP requests`);
      console.log(`   🔧 Services: Business logic`);
      console.log(`   🗃️  Models: Database layer`);
      console.log(`   🛡️  Middleware: Error handling`);
      console.log(`\n📋 Available Endpoints:`);
      console.log(`   GET    /api/users`);
      console.log(`   POST   /api/users`);
      console.log(`   GET    /api/posts/published`);
      console.log(`   PUT    /api/posts/:id/publish`);
      console.log(`   GET    /api/comments/pending`);
      console.log(`   PUT    /api/comments/:id/approve`);
      console.log(`   ... and more!`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async (signal) => {
  console.log(`\n🛑 Received ${signal}. Shutting down server...`);
  const db = require('./src/models');
  await db.sequelize.close();
  console.log('✅ Database connection closed.');
  process.exit(0);
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

if (require.main === module) {
  startServer();
}

module.exports = app;