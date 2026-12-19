const express = require("express");
const mongoose = require("mongoose");

const Bookmark = mongoose.model(
  "Bookmark",
  new mongoose.Schema({
    userId: String,
    url: String,
    label: String,
  })
);

const router = express.Router();

// A user's bookmarks.
router.get("/:userId", async (req, res) => {
  const bookmarks = await Bookmark.find({ userId: req.params.userId }).limit(200);
  res.json(bookmarks);
});

router.post("/", async (req, res) => {
  const { userId, url, label } = req.body;
  if (typeof userId !== "string" || typeof url !== "string" || typeof label !== "string") {
    return res.status(400).json({ message: "Invalid bookmark" });
  }
  if (!url.startsWith("https://")) {
    return res.status(400).json({ message: "Bookmarks must use https" });
  }
  const bookmark = await Bookmark.create({ userId, url, label });
  res.status(201).json(bookmark);
});

module.exports = router;
