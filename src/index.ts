import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { createApp } from './express-app';
import config from './config';
import logger from './utils/logger';

// Load environment variables
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'dev'}` });

const app = createApp();

// Database connection
const connectDatabase = async () => {
  try {
    await mongoose.connect(config.mongoUri);
    logger.info('MongoDB connected successfully', {
      database: mongoose.connection.name,
    });
  } catch (error) {
    logger.error('MongoDB connection error', { error });
    process.exit(1);
  }
};

// Graceful shutdown
const gracefulShutdown = async () => {
  try {
    await mongoose.connection.close();
    logger.info('MongoDB disconnected');
    process.exit(0);
  } catch (error) {
    logger.error('Error during shutdown', { error });
    process.exit(1);
  }
};

process.on('SIGINT', gracefulShutdown);
process.on('SIGTERM', gracefulShutdown);

// Start server
const startServer = async () => {
  try {
    await connectDatabase();

    const PORT = config.port;
    app.listen(PORT, () => {
      logger.info(`Milestone service listening on port ${PORT}`, {
        environment: process.env.NODE_ENV || 'development',
      });
    });
  } catch (error) {
    logger.error('Error starting server', { error });
    process.exit(1);
  }
};

startServer();
