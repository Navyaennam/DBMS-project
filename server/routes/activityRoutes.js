const express = require('express');
const router = express.Router();

const {
  createActivity,
  getActivities,
  joinActivity,
  getJoinedActivities,
  leaveActivity,
  getParticipants,
  deleteActivity,
  updateActivity,
  markAttendance, getAdminAnalytics, addFeedback 
} = require('../controllers/activityController');

const authMiddleware = require('../middleware/authMiddleware');


router.post('/create', createActivity);
router.get('/', getActivities);
router.post('/join/:id', authMiddleware, joinActivity);
router.get('/joined', authMiddleware, getJoinedActivities);
router.post('/leave/:id', authMiddleware, leaveActivity);
router.get('/participants/:id', getParticipants);
router.get('/admin/analytics', authMiddleware, getAdminAnalytics);
router.post('/feedback/:id', authMiddleware, addFeedback);

// ✅ Add these two at the bottom
router.put('/:id', updateActivity);
router.delete('/:id', deleteActivity); // <-- this is what's missing or not working
// routes/activityRoutes.js
router.post('/attendance/:id', authMiddleware, markAttendance);


module.exports = router;
