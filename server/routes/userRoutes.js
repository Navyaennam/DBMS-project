const express = require('express');
const router = express.Router();
const multer = require('multer');
const { registerUser, loginUser, getProfile, updateProfile } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Multer config
const path = require('path');
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

router.post('/signup', registerUser);
router.post('/login', loginUser);
router.get('/profile', authMiddleware, getProfile);
// Wrap multer to surface errors as JSON
router.put('/profile', authMiddleware, (req, res, next) => {
  upload.single('profilePic')(req, res, function (err) {
    if (err) {
      return res.status(400).json({ message: 'Upload error', error: err.message || String(err) });
    }
    next();
  });
}, updateProfile);

module.exports = router;
