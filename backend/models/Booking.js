import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  branch: { type: String, required: true },
  roomType: { type: String, enum: ["meeting", "gaming"], required: true },

  // New fields for cross-day bookings
  startDate: { type: String, required: true }, // YYYY-MM-DD
  endDate: { type: String, required: true },   // YYYY-MM-DD

  startTime: { type: String, required: true }, // HH:mm
  endTime: { type: String, required: true },   // HH:mm

  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model("Booking", BookingSchema);
export default Booking;
