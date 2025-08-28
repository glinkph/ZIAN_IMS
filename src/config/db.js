// Connects to MongoDB using Mongoose.
// Exports a function so tests can connect to a separate DB easily.

const mongoose = require('mongoose');

async function connectDB(uri) {
  const mongoUri = uri || process.env.MONGO_URI;
  if (!mongoUri) throw new Error('MONGO_URI is not set');
  // Use native connection; Mongoose 7+ uses recommended defaults.
  await mongoose.connect(mongoUri);
  console.log('✅ MongoDB connected:', mongoUri);
  return mongoose.connection;
}

module.exports = { connectDB };
