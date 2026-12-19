const express = require("express");
const fs = require("fs");
const path = require("path");

const UPLOAD_DIR = path.join(__dirname, "..", "uploads");
const router = express.Router();

// Download a previously uploaded file by name.
router.get("/:name", (req, res) => {
  const file = path.join(UPLOAD_DIR, req.params.name);
  fs.readFile(file, (err, data) => {
    if (err) return res.status(404).json({ message: "Not found" });
    res.type("application/octet-stream").send(data);
  });
});

module.exports = router;
