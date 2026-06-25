const mongoose = require('mongoose');

const connectDB = async () => {
  const dbUrl = process.env.MONGO_URI;

  if (!dbUrl) {
    console.error('Database connection failed: MONGO_URI environment variable is not defined.');
    process.exit(1);
  }

  try {
    await mongoose.connect(dbUrl);
    console.log('MongoDB successfully connected.');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Graceful shutdown handling
const gracefulShutdown = async (msg, callback) => {
  try {
    await mongoose.connection.close();
    console.log(`Mongoose disconnected through ${msg}`);
    callback();
  } catch (err) {
    console.error('Error during Mongoose connection teardown:', err.message);
    callback(err);
  }
};

// For nodemon restarts
process.once('SIGUSR2', () => {
  gracefulShutdown('nodemon restart', () => {
    process.kill(process.pid, 'SIGUSR2');
  });
});

// For app termination
process.on('SIGINT', () => {
  gracefulShutdown('app termination', () => {
    process.exit(0);
  });
});

// For Heroku app termination
process.on('SIGTERM', () => {
  gracefulShutdown('Heroku app shutdown', () => {
    process.exit(0);
  });
});

module.exports = connectDB;
