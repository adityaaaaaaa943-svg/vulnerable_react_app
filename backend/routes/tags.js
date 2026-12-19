const express = require("express");
const mongoose = require("mongoose");
const { requireUser } = require("../lib/requireUser");

const Tag = mongoose.model(
  "Tag",
  new mongoose.Schema({
    userId: String,
    name: { type: String, maxlength: 40 },
  })
);

const router = express.Router();

// The signed-in user's tags, alphabetical.
router.get("/", requireUser, async (req, res) => {
  try {
    const tags = await Tag.find({ userId: req.userId }).sort({ name: 1 }).limit(100);
    res.json(tags);
  } catch {
    res.status(500).json({ message: "Could not load tags" });
  }
});

router.post("/", requireUser, async (req, res) => {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (name === "" || name.length > 40) {
    return res.status(400).json({ message: "Tags are 1 to 40 characters" });
  }
  try {
    const tag = await Tag.create({ userId: req.userId, name });
    res.status(201).json(tag);
  } catch {
    res.status(500).json({ message: "Could not save the tag" });
  }
});

module.exports = router;
