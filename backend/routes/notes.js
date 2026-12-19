const express = require("express");
const mongoose = require("mongoose");

const Note = mongoose.model(
  "Note",
  new mongoose.Schema({
    userId: String,
    title: String,
    body: String,
  })
);

const router = express.Router();

// A user's notes.
router.get("/:userId", async (req, res) => {
  const notes = await Note.find({ userId: req.params.userId }).limit(100);
  res.json(notes);
});

router.post("/", async (req, res) => {
  const { userId, title, body } = req.body;
  if (typeof userId !== "string" || typeof title !== "string" || typeof body !== "string") {
    return res.status(400).json({ message: "Invalid note" });
  }
  const note = await Note.create({ userId, title, body });
  res.status(201).json(note);
});

module.exports = router;
