import express from "express";
import { verifyAdmin } from "../middleware/adminAuth.js";
import { adminLogin, getBookings, deleteBooking, changePassword, adminLogout, adminSession } from "../controllers/adminController.js";

const router = express.Router();

router.post("/login", adminLogin);
router.get("/session", verifyAdmin, adminSession);
router.post("/logout", adminLogout);

router.get("/bookings", verifyAdmin, getBookings);

router.delete("/bookings/:id", verifyAdmin, deleteBooking);

router.post("/change-password", verifyAdmin, changePassword);

export default router;
