const Activity = require('../models/Activity');
const User = require('../models/User'); 

// Create a new activity (admin only)
const createActivity = async (req, res) => {
  try {
    console.log('🔥 createActivity called');
    console.log('📥 req.body:', req.body);

    const { title, description, date, requiredSkills, hours,  startTime, endTime, location } = req.body;

    const newActivity = new Activity({
      title,
      description,
      date,
      requiredSkills,
      hours,
      startTime,
      endTime,
      location
    });

    const savedActivity = await newActivity.save();
    console.log('✅ Activity saved:', savedActivity);

    res.status(201).json(savedActivity);
  } catch (error) {
    console.error('❌ Error creating activity:', error);
    res.status(500).json({ message: 'Error creating activity', error });
  }
};


// Fetch all activities (public)
const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find();
    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching activities', error });
  }
};



const joinActivity = async (req, res) => {
  try {
    console.log("🔥 joinActivity called");
    console.log("🧠 req.user:", req.user);
    console.log("🎯 req.params.id:", req.params.id);

    const userId = req.user.id;
    const activityId = req.params.id;

    if (!activityId) {
      return res.status(400).json({ message: 'Missing activity ID' });
    }

    // ✅ Declare activity first before using
    const activity = await Activity.findById(activityId);
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    // ✅ Check if user already joined
    if (activity.participants.includes(userId)) {
      return res.status(400).json({ message: 'Already joined this activity' });
    }

    // ✅ Add user to participants
    activity.participants.push(userId);
    await activity.save();

    console.log("✅ Joined activity successfully!");
    res.status(200).json({ message: 'Joined activity successfully' });
  } catch (error) {
    console.error("❌ Error joining activity:", error);
    res.status(500).json({ message: 'Error joining activity', error });
  }
};

module.exports = { joinActivity };




const getJoinedActivities = async (req, res) => {
  try {
    const userId = req.user.id;
    const activities = await Activity.find({ participants: userId });
    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching joined activities', error });
  }
};


const leaveActivity = async (req, res) => {
  try {

     console.log('🔥 leaveActivity called');
    console.log('🧠 req.user:', req.user);
    console.log('🎯 req.params.id:', req.params.id);

    const userId = req.user.id;
    const activityId = req.params.id;

    const activity = await Activity.findById(activityId);
    if (!activity) return res.status(404).json({ message: 'Activity not found' });

    activity.participants = activity.participants.filter(
      (id) => id.toString() !== userId
    );
    await activity.save();

    res.status(200).json({ message: 'Successfully left activity' });
  } catch (error) {
    res.status(500).json({ message: 'Error leaving activity', error });
  }
};

const getParticipants = async (req, res) => {
  try {
    const activityId = req.params.id;

    const activity = await Activity.findById(activityId).populate(
      'participants',
      'name email' // ✅ only fetch these fields
    );

    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }

    res.status(200).json({
      title: activity.title,
      participants: activity.participants,
    });
  } catch (error) {
    console.error('❌ Error fetching participants:', error);
    res.status(500).json({ message: 'Error fetching participants', error });
  }
};

// Add feedback to an activity by a volunteer
const addFeedback = async (req, res) => {
  try {
    const userId = req.user?.id;
    const activityId = req.params.id;
    const { rating, comment } = req.body;

    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' });
    }

    const activity = await Activity.findById(activityId);
    if (!activity) return res.status(404).json({ message: 'Activity not found' });

    // Only participants can leave feedback
    const isParticipant = activity.participants.some((p) => p.toString() === userId);
    if (!isParticipant) {
      return res.status(403).json({ message: 'Only participants can leave feedback' });
    }

    // Append or update user's feedback (one per user)
    const existingIndex = (activity.feedback || []).findIndex((f) => f.user.toString() === userId);
    if (existingIndex >= 0) {
      activity.feedback[existingIndex].rating = rating;
      activity.feedback[existingIndex].comment = comment || '';
      activity.feedback[existingIndex].createdAt = new Date();
    } else {
      activity.feedback = activity.feedback || [];
      activity.feedback.push({ user: userId, rating, comment: comment || '' });
    }

    await activity.save();
    res.status(200).json({ message: 'Feedback saved' });
  } catch (err) {
    console.error('❌ Error adding feedback:', err);
    res.status(500).json({ message: 'Error adding feedback' });
  }
};

const deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);
    if (!activity) {
      return res.status(404).json({ message: 'Activity not found' });
    }
    res.status(200).json({ message: 'Activity deleted successfully' });
  } catch (err) {
    console.error('❌ Error deleting activity:', err);
    res.status(500).json({ message: 'Error deleting activity', error: err });
  }
};




const updateActivity = async (req, res) => {
  try {
    const updated = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Error updating activity', error: err });
  }

};

const markAttendance = async (req, res) => {
  try {
    console.log("📍 markAttendance called");
    console.log("🪪 Decoded user from token:", req.user);
    console.log("🆔 Activity ID:", req.params.id);

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Unauthorized: No user ID' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      console.log("❌ User not found in DB");
      return res.status(404).json({ message: 'User not found' });
    }

    user.totalHours += 1;
    await user.save();

    console.log("✅ Attendance marked for:", user.email);
    res.status(200).json({ message: '✅ Attendance marked!' });

  } catch (err) {
    console.error("🔥 Error in markAttendance:", err.message);
    res.status(500).json({ message: 'Error marking attendance', error: err.message });
  }
};

const getAdminAnalytics = async (req, res) => {
  try {
    const activities = await Activity.find().populate('participants');

    const totalActivities = activities.length;
    const allParticipants = activities.flatMap((a) => a.participants.map(p => p._id.toString()));
    const uniqueParticipants = [...new Set(allParticipants)];
    const avgParticipants = totalActivities ? (allParticipants.length / totalActivities).toFixed(1) : 0;

    let totalVolunteerHours = 0;
    let activitiesThisWeek = 0;
    let upcomingActivities = [];

    const now = new Date();

    // Popularity and upcoming filter
    let mostPopular = null;
    for (let act of activities) {
      totalVolunteerHours += (act.participants.length * (act.hours || 0));
      const dateDiff = (new Date(act.date) - now) / (1000 * 60 * 60 * 24);

      if (dateDiff >= 0 && dateDiff <= 7) {
        upcomingActivities.push({
          _id: act._id,
          title: act.title,
          date: act.date,
        });
      }

      if (!mostPopular || act.participants.length > mostPopular.participants.length) {
        mostPopular = act;
      }
    }

    // Volunteers without attendance
    const allUsers = await User.find({ role: 'volunteer' });
    const volunteersWithoutAttendance = allUsers.filter(u => (u.totalHours || 0) === 0);

    // Top contributors
    const topContributors = allUsers
      .filter(u => u.totalHours > 0)
      .sort((a, b) => b.totalHours - a.totalHours)
      .slice(0, 5);

    res.json({
      totalActivities,
      totalParticipants: uniqueParticipants.length,
      avgParticipants,
      totalVolunteerHours,
      activitiesThisWeek,
      upcomingActivities,
      mostPopularActivity: mostPopular?.title || null,
      volunteersWithoutAttendance,
      topContributors
    });
  } catch (err) {
    console.error('❌ Admin Analytics Error:', err);
    res.status(500).json({ message: 'Failed to load analytics' });
  }
};


module.exports = { 
  createActivity, 
  getActivities, 
  joinActivity, 
  getJoinedActivities, 
  leaveActivity, 
  getParticipants, 
  deleteActivity, 
  updateActivity, 
  markAttendance, 
  getAdminAnalytics, 
  addFeedback
};
