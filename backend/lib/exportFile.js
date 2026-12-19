const fs = require("fs");
const path = require("path");

const EXPORT_DIR = path.join(__dirname, "..", "exports");

// Writes a user's export to disk under the given name.
function writeExport(name, contents) {
  const target = path.join(EXPORT_DIR, name);
  fs.writeFileSync(target, contents);
  return target;
}

module.exports = { writeExport };
