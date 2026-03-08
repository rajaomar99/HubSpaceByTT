// will run this file only once to create an admin in the database.
import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";

dotenv.config();

async function seedAdmin() {
  await mongoose.connect(process.env.MONGODB_URI);
  const existing = await Admin.findOne({ username: "admin" });
  if (existing) return console.log("Admin already exists");

  const hashed = await bcrypt.hash("admin1122", 10);
  await Admin.create({ username: "admin", password: hashed });

  console.log("Admin created");
  process.exit();
}

seedAdmin();
