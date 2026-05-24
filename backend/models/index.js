// models/index.js - Database Models
import mongoose from 'mongoose';
import bcryptjs from 'bcryptjs';

// ============================================
// USER MODEL
// ============================================
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false
  },
  role: {
    type: String,
    enum: ['admin', 'officer', 'public'],
    default: 'public'
  },
  badge_number: {
    type: String,
    sparse: true,
    unique: true
  },
  department: {
    type: String,
    sparse: true
  },
  designation: String,
  phone: String,
  avatar: String,
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  try {
    const salt = await bcryptjs.genSalt(10);
    this.password = await bcryptjs.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcryptjs.compare(enteredPassword, this.password);
};

// ============================================
// FIR MODEL
// ============================================
const firSchema = new mongoose.Schema({
  fir_number: {
    type: String,
    required: true,
    unique: true
  },
  title: String,
  description: String,
  status: {
    type: String,
    enum: ['open', 'closed', 'under_investigation'],
    default: 'open'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ============================================
// CRIMINAL MODEL
// ============================================
const criminalSchema = new mongoose.Schema({
  name: String,
  photo: String,
  criminal_id: {
    type: String,
    unique: true
  },
  status: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ============================================
// COMPLAINT MODEL
// ============================================
const complaintSchema = new mongoose.Schema({
  complaint_number: {
    type: String,
    unique: true
  },
  title: String,
  description: String,
  status: {
    type: String,
    default: 'pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ============================================
// INVESTIGATION MODEL
// ============================================
const investigationSchema = new mongoose.Schema({
  investigation_id: {
    type: String,
    unique: true
  },
  fir_id: mongoose.Schema.Types.ObjectId,
  status: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// ============================================
// NOTIFICATION MODEL
// ============================================
const notificationSchema = new mongoose.Schema({
  user_id: mongoose.Schema.Types.ObjectId,
  message: String,
  read: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create models
export const User = mongoose.model('User', userSchema);
export const FIR = mongoose.model('FIR', firSchema);
export const Criminal = mongoose.model('Criminal', criminalSchema);
export const Complaint = mongoose.model('Complaint', complaintSchema);
export const Investigation = mongoose.model('Investigation', investigationSchema);
export const Notification = mongoose.model('Notification', notificationSchema);
