const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const bodyParser = require("body-parser");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const path = require("path");

const app = express();

// Middleware setup
app.use(bodyParser.json());
app.use(cors());

// MongoDB connection setup
mongoose.connect("mongodb://localhost:27017/mydatabase", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB connection error:"));
db.once("open", () => {
  console.log("Connected to MongoDB");
});

// Multer setup for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage: storage });

// Define User schema and model
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  gender: String,
  dob: String,
  uniqueIdentification: String,
  password: { type: String, required: true },
  transactionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Seller' }]
});
const User = mongoose.model("User", userSchema);

// Define Seller schema and model
const sellerSchema = new mongoose.Schema({
  ownerName: { type: String, required: true },
  acres: { type: Number, required: true },
  registrationNumber: String,
  landPrice: Number,
  locality: { type: String, required: true },
  surveyNumber: String,
  landStatus: String,
  imageUpload: String,
  transactionId: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});
const Seller = mongoose.model("Seller", sellerSchema);

// Define Surveyor schema and model
const surveyorSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const Surveyor = mongoose.model('Surveyor', surveyorSchema);

// Route to handle user registration
app.post("/api/register", async (req, res) => {
  const {
    firstName,
    lastName,
    phoneNumber,
    email,
    gender,
    dob,
    uniqueIdentification,
    password,
  } = req.body;

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const newUser = new User({
      firstName,
      lastName,
      phoneNumber,
      email,
      gender,
      dob,
      uniqueIdentification,
      password: hashedPassword,
    });

    // Save user to the database
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Route to handle user login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      console.error("User not found");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.error("Password does not match");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign({ id: user._id }, "your_jwt_secret_key", {
      expiresIn: "1h",
    });

    res.status(200).json({ token });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ message: "Login failed. Please try again.", error: error.message });
  }
});

// Route to handle surveyor signup
app.post("/api/surveyor/signup", async (req, res) => {
  const { email, password, securityKey } = req.body;

  console.log('Received signup request with:', email, password, securityKey);

  try {
    // Check if surveyor already exists
    const existingSurveyor = await Surveyor.findOne({ email });
    if (existingSurveyor) {
      return res.status(400).json({ message: 'Surveyor already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new surveyor
    const newSurveyor = new Surveyor({
      email,
      password: hashedPassword,
    });

    // Save surveyor to the database
    await newSurveyor.save();

    res.status(201).json({ message: 'Surveyor inserted successfully' });
  } catch (error) {
    console.error('Error inserting surveyor:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Route to handle surveyor login
app.post("/api/surveyor/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find surveyor by email
    const surveyor = await Surveyor.findOne({ email });
    if (!surveyor) {
      console.error("Surveyor not found");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Check password using bcrypt compare
    const isMatch = await bcrypt.compare(password, surveyor.password);
    if (!isMatch) {
      console.error("Password does not match");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Generate JWT or perform other actions upon successful login
    const token = jwt.sign({ id: surveyor._id }, "your_jwt_secret_key", {
      expiresIn: "1h",
    });

    res.status(200).json({ token });
  } catch (error) {
    console.error("Error logging in surveyor:", error);
    res.status(500).json({ message: "Login failed. Please try again.", error: error.message });
  }
});

// Route to handle form submission for seller details
app.post("/api/sellerDetails", upload.single("imageUpload"), async (req, res) => {
  try {
    console.log("Received form data:", req.body);
    console.log("Received file:", req.file);

    // Generate new transaction ID
    const transactionId = `TRANS-${Math.random().toString(36).substr(2, 9)}`;

    // Create new Seller instance
    const newSellerDetails = new Seller({
      ownerName: req.body.ownerName,
      acres: req.body.acres,
      registrationNumber: req.body.registrationNumber,
      landPrice: req.body.landPrice,
      locality: req.body.locality,
      surveyNumber: req.body.surveyNumber,
      landStatus: req.body.landStatus,
      imageUpload: req.file.path,
      userId: req.body.userId // Assuming userId is sent in request body
    });

    // Save seller details
    await newSellerDetails.save();

    // Update User with transaction ID
    const updatedUser = await User.findByIdAndUpdate(
      req.body.userId, // Assuming userId is sent in request body
      { $push: { transactionIds: newSellerDetails._id } }, // Add the new Seller _id to the user's transactionIds array
      { new: true }
    );

    console.log("Updated User:", updatedUser);

    res.status(201).json({ message: "Seller details submitted successfully", transactionId });
  } catch (error) {
    console.error("Error saving seller details:", error);
    res.status(500).json({ message: "Failed to save seller details" });
  }
});

// Route to update seller details with transaction ID
app.post("/api/updateSellerTransactionId", async (req, res) => {
  try {
    const { sellerId, transactionId } = req.body;

    // Update Seller document with transaction ID
    const updatedSeller = await Seller.findByIdAndUpdate(
      sellerId,
      { transactionId: transactionId },
      { new: true }
    );

    if (!updatedSeller) {
      return res.status(404).json({ message: "Seller not found" });
    }

    // Update User's transactionIds array with the Seller's _id
    const user = await User.findOneAndUpdate(
      { _id: updatedSeller.userId },
      { $push: { transactionIds: updatedSeller._id } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    console.log("Updated seller with transaction ID:", updatedSeller);

    res.status(200).json({ message: "Transaction ID updated successfully", seller: updatedSeller });
  } catch (error) {
    console.error("Error updating transaction ID:", error);
    res.status(500).json({ message: "Failed to update transaction ID" });
  }
});

// Route to fetch all seller details
app.get("/api/sellerDetails", async (req, res) => {
  try {
    const sellers = await Seller.find();
    res.status(200).json(sellers);
  } catch (error) {
    console.error("Error retrieving seller details:", error);
    res.status(500).json({ error: "Error retrieving seller details" });
  }
});

// Route to fetch the latest seller details
app.get("/api/latestSellerDetails", async (req, res) => {
  try {
    const latestSeller = await Seller.findOne().sort({ _id: -1 }).exec();
    if (!latestSeller) {
      return res.status(404).json({ message: "Seller details not found" });
    }
    res.status(200).json(latestSeller);
  } catch (error) {
    console.error("Error fetching latest seller details:", error);
    res.status(500).json({ message: "Failed to fetch seller details" });
  }
});

// Serve static files from the uploads directory
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
