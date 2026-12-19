const express = require("express");
const fs = require("fs");
const path = require("path");

const AVATAR_DIR = path.join(__dirname, "..", "avatars");
const router = express.Router();

// Serve a profile picture by file name.
router.get("/:name", (req, res) => {
  fs.readFile(path.join(AVATAR_DIR, req.params.name), (err, data) => {
    if (err) return res.status(404).json({ message: "Not found" });
    res.type("image/png").send(data);
  });
});

module.exports = router;
