const mongoose = require('mongoose');

let isConnected = false;

async function connectDB() {
  if (isConnected) return;

  if (!process.env.MONGODB_URI || process.env.MONGODB_URI.includes('<user>')) {
    console.warn('⚠️  MONGODB_URI is not properly configured in .env');
    console.warn('   Registration and data persistence will NOT work.');
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isConnected = true;
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.error('   Please ensure MongoDB is running or check your MONGODB_URI in .env');
    // For demo purposes, we do not exit, but features requiring DB will fail gracefully
  }
}

module.exports = { connectDB };
