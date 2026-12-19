import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// 1. MongoDB Database se connect karein
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Database"))
  .catch((err) => console.log("❌ MongoDB Connection Error: ", err));

// 2. Database Schema (Kaise data save hoga)
const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now },
});

const Subscriber = mongoose.model("Subscriber", subscriberSchema);

// 3. API Route (Frontend se data accept karne ke liye)
app.post("/api/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }

  try {
    // Check karein ki email pehle se toh nahi hai
    const existingUser = await Subscriber.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "You are already subscribed!" });
    }

    // Naya email database mein save karein
    const newSubscriber = new Subscriber({ email });
    await newSubscriber.save();

    // Response bhejein
    res.status(201).json({ success: true, message: "Thank you for subscribing!" });
  } catch (error) {
    console.error("Database Error:", error);
    res.status(500).json({ success: false, message: "Server error. Please try again." });
  }
});

// 4. Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`);
});