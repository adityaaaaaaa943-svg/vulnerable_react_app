const jwt = require("jsonwebtoken");

// Rejects the request unless it carries a valid token; sets req.userId.
function requireUser(req, res, next) {
  const header = req.headers["authorization"] || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Sign in required" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    req.userId = String(decoded.id);
    next();
  } catch {
    res.status(401).json({ message: "Sign in required" });
  }
}

module.exports = { requireUser };
