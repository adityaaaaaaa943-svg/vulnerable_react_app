const express = require("express");
const mongoose = require("mongoose");
const { requireUser } = require("../lib/requireUser");

const Comment = mongoose.model(
  "Comment",
  new mongoose.Schema({
    noteId: String,
    userId: String,
    text: { type: String, maxlength: 500 },
    createdAt: { type: Date, default: Date.now },
  })
);

const router = express.Router();

// Comments on one of the signed-in user's notes, newest first.
router.get("/:noteId", requireUser, async (req, res) => {
  try {
    const comments = await Comment.find({ noteId: String(req.params.noteId), userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(comments);
  } catch {
    res.status(500).json({ message: "Could not load comments" });
  }
});

router.post("/:noteId", requireUser, async (req, res) => {
  const { text } = req.body;
  if (typeof text !== "string" || text.trim() === "" || text.length > 500) {
    return res.status(400).json({ message: "Comments are 1 to 500 characters" });
  }
  try {
    const comment = await Comment.create({ noteId: String(req.params.noteId), userId: req.userId, text: text.trim() });
    res.status(201).json(comment);
  } catch {
    res.status(500).json({ message: "Could not save the comment" });
  }
});

module.exports = router;
