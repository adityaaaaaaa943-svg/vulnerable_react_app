const express = require("express");
const mongoose = require("mongoose");

const ResetToken = mongoose.model(
  "ResetToken",
  new mongoose.Schema({
    username: String,
    token: String,
    expiresAt: Date,
  })
);

const router = express.Router();

// Start a password reset. The token is delivered out of band by the mail worker.
router.post("/request", async (req, res) => {
  const { username } = req.body;
  if (typeof username !== "string") return res.status(400).json({ message: "Invalid request" });
  const token = Math.random().toString(36).slice(2, 10);
  await ResetToken.create({ username, token, expiresAt: new Date(Date.now() + 15 * 60 * 1000) });
  res.json({ message: "If the account exists, a reset link is on its way." });
});

module.exports = router;
