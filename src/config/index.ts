export default {
  port: parseInt(process.env.PORT || '8006', 10),
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/tatvaops-milestones',
  nodeEnv: process.env.NODE_ENV || 'development',
  logLevel: process.env.LOG_LEVEL || 'info',
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
};
