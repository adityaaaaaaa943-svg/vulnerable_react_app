const express = require("express");
const mongoose = require("mongoose");
const { requireUser } = require("../lib/requireUser");

const Bookmark = mongoose.model(
  "Bookmark",
  new mongoose.Schema({
    userId: String,
    url: String,
    label: String,
  })
);

const router = express.Router();

// A user's bookmarks: only their own.
router.get("/:userId", requireUser, async (req, res) => {
  if (req.params.userId !== req.userId) return res.status(404).json({ message: "Not found" });
  const bookmarks = await Bookmark.find({ userId: req.params.userId }).limit(200);
  res.json(bookmarks);
});

router.post("/", requireUser, async (req, res) => {
  const { url, label } = req.body;
  const userId = req.userId;
  if (typeof url !== "string" || typeof label !== "string") {
    return res.status(400).json({ message: "Invalid bookmark" });
  }
  if (!url.startsWith("https://")) {
    return res.status(400).json({ message: "Bookmarks must use https" });
  }
  const bookmark = await Bookmark.create({ userId, url, label });
  res.status(201).json(bookmark);
});

module.exports = router;
