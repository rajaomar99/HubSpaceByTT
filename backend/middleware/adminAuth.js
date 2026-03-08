import jwt from "jsonwebtoken";

export const verifyAdmin = (req, res, next) => {
  // Prefer httpOnly cookie; fall back to Authorization header for tools/tests.
  const cookieToken = req.cookies?.adminToken;
  const header = req.headers.authorization;
  const headerToken = header ? header.split(" ")[1] : null;
  const token = cookieToken || headerToken;

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }
    req.userId = decoded.id; // admin document _id
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
