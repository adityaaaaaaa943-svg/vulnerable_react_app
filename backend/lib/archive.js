const fs = require("fs");
const path = require("path");

const ARCHIVE_DIR = path.join(__dirname, "..", "archive");

// Reads an archived file by name.
function readArchive(name) {
  return fs.readFileSync(path.join(ARCHIVE_DIR, name), "utf8");
}

module.exports = { readArchive };
