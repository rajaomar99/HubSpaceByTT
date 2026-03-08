import Booking from "../models/Booking.js";
import { sendEmail } from "../lib/sendEmail.js";
import { parseDateTime, convertTo12Hour, formatDateFunc } from "../lib/dateTimeFuncs.js";

export const createBooking = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      branch,
      roomType,
      startDate,
      endDate,
      startTime,
      endTime,
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !branch ||
      !roomType ||
      !startDate ||
      !endDate ||
      !startTime ||
      !endTime
    ) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (roomType !== "gaming" && roomType !== "meeting") {
      return res
        .status(400)
        .json({ message: "Room type must be meeting OR gaming" });
    }

    // Build absolute start/end datetimes for validation and conflicts.
    const bookingStart = parseDateTime(startDate, startTime);
    const bookingEnd = parseDateTime(endDate, endTime);

    if (bookingEnd <= bookingStart) {
      return res
        .status(400)
        .json({ message: "End date/time must be after start date/time." });
    }

    // Prevent booking in the past
    const now = new Date();
    if (bookingStart < now) {
      return res.status(400).json({ message: "Cannot book a past time." });
    }

    // Get candidates that overlap the date range.
    const candidates = await Booking.find({
      branch,
      roomType,
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    }).select("startDate endDate startTime endTime -_id");

    // Precise overlap check using full date + time.
    const conflict = candidates.some((b) => {
      const existingStart = parseDateTime(b.startDate, b.startTime);
      const existingEnd = parseDateTime(b.endDate, b.endTime);

      return bookingStart < existingEnd && bookingEnd > existingStart;
    });

    if (conflict) {
      return res
        .status(409)
        .json({ message: "This time slot is already booked." });
    }

    // Save booking after validation passes.
    const newBooking = new Booking({
      fullName,
      email,
      phone,
      branch,
      roomType,
      startDate,
      endDate,
      startTime,
      endTime,
    });

    await newBooking.save();

    // Send emails in a non-blocking way for the booking flow.
    try {
      const htmlContent = `
        <h2>New Booking Received</h2>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Branch:</strong> ${branch}</p>
        <p><strong>Room Type:</strong> ${roomType}</p>
        <p><strong>Start:</strong> ${formatDateFunc(startDate)} ${convertTo12Hour(
        startTime
      )}</p>
        <p><strong>End:</strong> ${formatDateFunc(endDate)} ${convertTo12Hour(endTime)}</p>
      `;

      await sendEmail({
        to: process.env.ADMIN_EMAIL,
        subject: `New Booking received from ${fullName}`,
        text: `New Booking received. Full Name: ${fullName}, Email: ${email}, Phone: ${phone}, Branch: ${branch}, Room Type: ${roomType}, Start: ${startDate} ${startTime}, End: ${endDate} ${endTime}`,
        html: htmlContent,
      });

      await sendEmail({
        to: email,
        subject: `Thankyou for your Booking at HUBSPACEBYTT`,
        text: `New Booking received. Full Name: ${fullName}, Email: ${email}, Phone: ${phone}, Branch: ${branch}, Room Type: ${roomType}, Start: ${startDate} ${startTime}, End: ${endDate} ${endTime}`,
        html: htmlContent,
      });
    } catch (mailErr) {
      // Don't fail the booking if email delivery fails.
      console.warn("Email send failed:", mailErr);
    }

    res.status(201).json({ message: "Booking successful!" });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getBookingsByDate = async (req, res) => {
  try {
    const { startDate, endDate, branch, roomType } = req.query;
    if (!startDate || !endDate || !branch || !roomType) {
      return res
        .status(400)
        .json({ message: "startDate, endDate, branch and roomType required" });
    }

    const bookings = await Booking.find({
      branch,
      roomType,
      startDate: { $lte: endDate },
      endDate: { $gte: startDate },
    })
      .select("startDate endDate startTime endTime -_id")
      .sort({ startDate: 1, startTime: 1 });

    res.json(bookings);
  } catch (err) {
    console.error("Fetch bookings error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
