const fs = require('fs');
const path = require('path');

/** Reads a JSON file from /data, e.g. readJson('ui/login.json'). */
function readJson(relativePath) {
  const full = path.resolve(__dirname, '..', 'data', relativePath);
  return JSON.parse(fs.readFileSync(full, 'utf-8'));
}

module.exports = { readJson };
