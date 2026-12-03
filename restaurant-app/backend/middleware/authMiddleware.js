const jwt = require("jsonwebtoken");
const User = require("../models/User");

const getJwtSecret = () =>
  process.env.JWT_SECRET || "dev_restaurant_secret_change_in_production";

function extractToken(req) {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) {
    return header.slice(7).trim();
  }
  return null;
}

/**
 * Require valid JWT token and attach req.user.
 */
async function protect(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      return res.status(401).json({ error: "Authentication required. Please log in." });
    }

    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ error: "Account no longer exists." });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired session. Please log in again." });
  }
}

/**
 * Attach req.user if a valid JWT is present, otherwise continue as guest.
 */
async function optionalAuth(req, _res, next) {
  try {
    const token = extractToken(req);
    if (token) {
      const decoded = jwt.verify(token, getJwtSecret());
      const user = await User.findById(decoded.id).select("-password");
      if (user) req.user = user;
    }
  } catch (_err) {
    // Ignore invalid optional token and continue as guest
  }
  next();
}

module.exports = { protect, optionalAuth, getJwtSecret };
