import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import cookieParser from "cookie-parser";
import adminRoutes from "./routes/admin.js";
import bookingRoutes from "./routes/booking.js";
import contactFormRoute from "./routes/contact.js"
import { connectDB } from "./lib/db.js"

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL,
    // Allow auth cookies from the frontend.
    credentials: true
}));
app.use(express.json());
// Parse httpOnly cookies for admin auth.
app.use(cookieParser());

// Routes
app.use("/api/admin", adminRoutes);
app.use("/api/bookings", bookingRoutes);
app.use('/api/contactform', contactFormRoute)

app.listen(PORT, () => {
    console.log(`Server running on PORT ${PORT}`)
    // Connect after server start to avoid blocking startup logs.
    connectDB()
})
