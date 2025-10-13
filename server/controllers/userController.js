const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ✅ REGISTER
const registerUser = async (req, res) => {
  const { name, email, password, role, skills } = req.body;

  try {
    if (role === 'admin' && !email.endsWith('@nirmaan.com')) {
      return res.status(400).json({ message: 'Admins must have @nirmaan.com email' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      skills,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'defaultsecret');

    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        profilePic: user.profilePic,
      },
      token,
    });
  } catch (error) {
    console.error('❌ Registration failed:', error);
    res.status(500).json({ message: 'Registration failed', error });
  }
};

// ✅ LOGIN
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (user.role === 'admin' && !email.endsWith('@nirmaan.com')) {
      return res.status(403).json({ message: 'Admin must login with @nirmaan.com email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid password' });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'defaultsecret');

    res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        profilePic: user.profilePic,
      },
      token,
    });
  } catch (error) {
    console.error('❌ Login failed:', error);
    res.status(500).json({ message: 'Login failed', error });
  }
};

// ✅ GET PROFILE
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ UPDATE PROFILE (with pic upload)
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { name, phone, dob, gender, nationality, address } = req.body;

    user.name = name || user.name;
    user.phone = phone || user.phone;
    user.dob = dob || user.dob;
    // Normalize gender to match schema enum ['male','female','other']
    if (gender) {
      const normalizedGender = String(gender).toLowerCase();
      const allowed = ['male', 'female', 'other'];
      user.gender = allowed.includes(normalizedGender) ? normalizedGender : user.gender;
    }
    user.nationality = nationality || user.nationality;
    user.address = address || user.address;

    // ✅ handle file upload
    if (req.file) {
      user.profilePic = `/uploads/${req.file.filename}`;
    }

    await user.save();
    res.json(user);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

module.exports = { registerUser, loginUser, getProfile, updateProfile };
