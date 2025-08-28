const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// Define the shape of a User document
const userSchema = new mongoose.Schema({
  email:   { type: String, unique: true, required: true, lowercase: true, trim: true },
  password:{ type: String, required: true, minlength: 6 },
  role:    { type: String, enum: ['admin','clerk','manager','customer'], default: 'customer' },
  name:    { type: String, trim: true }
}, { timestamps: true });

// Hash password before saving if modified
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();       // skip if unchanged
  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds);
  next();
});

// Helper to compare passwords during login
userSchema.methods.comparePassword = function(candidate) {
  return bcrypt.compare(candidate, this.password);
};

module.exports = mongoose.model('User', userSchema);
