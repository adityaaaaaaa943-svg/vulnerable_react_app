const express = require("express");
const mongoose = require("mongoose");
const { requireUser } = require("../lib/requireUser");

const Note = mongoose.model(
  "Note",
  new mongoose.Schema({
    userId: String,
    title: String,
    body: String,
  })
);

const router = express.Router();

// A user's notes: only their own.
router.get("/:userId", requireUser, async (req, res) => {
  if (req.params.userId !== req.userId) return res.status(404).json({ message: "Not found" });
  const notes = await Note.find({ userId: req.params.userId }).limit(100);
  res.json(notes);
});

router.post("/", requireUser, async (req, res) => {
  const { title, body } = req.body;
  const userId = req.userId;
  if (typeof title !== "string" || typeof body !== "string") {
    return res.status(400).json({ message: "Invalid note" });
  }
  if (title.length > 120) {
    return res.status(400).json({ message: "Title is too long" });
  }
  const note = await Note.create({ userId, title, body });
  res.status(201).json(note);
});

module.exports = router;
