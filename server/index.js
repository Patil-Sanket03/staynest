import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/properties.js';
import bookingRoutes from './routes/bookings.js';
import userRoutes from './routes/users.js';
import reviewRoutes from './routes/reviews.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database readiness check middleware - provides informative error if DB isn't ready
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message: 'MongoDB is not connected. Please ensure your IP address (e.g. 49.43.27.28 or 0.0.0.0/0) is whitelisted in MongoDB Atlas under Network Access.'
    });
  }
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reviews', reviewRoutes);

app.get('/', (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'Connected' : 'Connecting or Disconnected';
  res.json({ message: 'StayNest API is running!', database: dbStatus });
});

// Start Express server immediately
app.listen(PORT, () => {
  console.log(`StayNest backend server running on port ${PORT}`);
});

// Database connection
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/staynest_dev';
mongoose.connect(mongoUri)
  .then(() => {
    console.log('Successfully connected to MongoDB Atlas');
  })
  .catch((err) => {
    console.error('\n======================================================');
    console.error('❌ FAILED TO CONNECT TO MONGODB ATLAS!');
    console.error('Reason: IP address is not whitelisted in MongoDB Atlas.');
    console.error('To fix:');
    console.error('1. Go to https://cloud.mongodb.com');
    console.error('2. Click "Network Access" under the Security menu on the left.');
    console.error('3. Click "Add IP Address" -> choose "ALLOW ACCESS FROM ANYWHERE" (0.0.0.0/0) or add your current IP.');
    console.error('4. Wait 1 minute for Atlas to apply changes, then retry.');
    console.error('======================================================\n');
  });
