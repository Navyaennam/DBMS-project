const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['volunteer', 'admin'], default: 'volunteer' },
  skills: [String],
  totalHours: { type: Number, default: 0 },
   phone: { type: String },
  dob: { type: String }, // or Date, if you want stricter validation
  gender: { type: String, enum: ['male', 'female', 'other'] },
  nationality: { type: String },
  address: { type: String },
  profilePic: {type: String, default:''}
});

module.exports = mongoose.model('User', userSchema);
