const express = require("express");
const mongoose = require("mongoose");

const VerifyCode = mongoose.model(
  "VerifyCode",
  new mongoose.Schema({
    username: String,
    code: String,
    expiresAt: Date,
  })
);

const router = express.Router();

// Start email verification. The code is delivered by the mail worker.
router.post("/start", async (req, res) => {
  const { username } = req.body;
  if (typeof username !== "string") return res.status(400).json({ message: "Invalid request" });
  const code = Math.random().toString(36).slice(2, 8);
  await VerifyCode.create({ username, code, expiresAt: new Date(Date.now() + 10 * 60 * 1000) });
  res.json({ message: "Check your email for a code." });
});

module.exports = router;
