import express from "express";
const router = express.Router();
import { createBooking, getBookingsByDate } from "../controllers/bookingController.js"

router.post("/", createBooking);

router.get("/by-date", getBookingsByDate);

export default router;
