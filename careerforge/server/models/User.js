const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: 100,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 8,
    select: false,
  },

  // ── Subscription ────────────────────────────────────────────────────────
  plan: {
    type: String,
    enum: ['free', 'pro'],
    default: 'free',
  },
  resumeCount: {
    type: Number,
    default: 0,
  },
  stripeCustomerId: String,
  stripeSubscriptionId: String,
  planExpiresAt: Date,

  // ── Profile ──────────────────────────────────────────────────────────────
  avatar: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// ── Hash password before save ────────────────────────────────────────────────
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// ── Compare passwords ─────────────────────────────────────────────────────────
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// ── Can create resume? ────────────────────────────────────────────────────────
userSchema.methods.canCreateResume = function () {
  if (this.plan === 'pro') return true;
  return this.resumeCount < 1; // Free plan: 1 resume only
};

module.exports = mongoose.model('User', userSchema);
