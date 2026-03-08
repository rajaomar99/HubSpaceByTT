import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import Booking from "../models/Booking.js";

// Centralized cookie settings for admin auth.
const getCookieOptions = () => ({
  httpOnly: true,
  sameSite: process.env.COOKIE_SAMESITE || "lax",
  secure: process.env.COOKIE_SECURE === "true",
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

export const adminLogin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Store JWT in httpOnly cookie so it is not readable by JS.
    res.cookie("adminToken", token, getCookieOptions());
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const adminLogout = (req, res) => {
  res.clearCookie("adminToken", getCookieOptions());
  res.json({ message: "Logged out" });
};

export const adminSession = (req, res) => {
  res.json({ ok: true });
};

export const getBookings = async (req, res) => {
  const { startDate } = req.query;
  if (!startDate)
    return res
      .status(400)
      .json({ message: "start date query param required (YYYY-MM-DD)" });

  try {
    const bookings = await Booking.find({ startDate }).sort({ startTime: 1 });
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });

    return res.json({ message: "Booking deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const admin = await Admin.findById(req.userId);
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    const ok = await bcrypt.compare(currentPassword, admin.password);
    if (!ok) {
      return res.status(400).json({ message: "Current password incorrect" });
    }

    // Hash new password before saving
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds);
    admin.password = hashedPassword;

    await admin.save();

    res.json({ message: "Password changed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
