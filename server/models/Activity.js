const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  title: String,
  description: String,
  date: Date,
  requiredSkills: [String],
  participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  hours: Number, // Optional if you're tracking volunteer hours
   attendance: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      timestamp: { type: Date, default: Date.now }
    }
  ],
  startTime: String,
endTime: String,
location: String,
  feedback: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      rating: { type: Number, min: 1, max: 5 },
      comment: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
});

module.exports = mongoose.model('Activity', activitySchema);
