const fs = require('fs');
const path = require('path');
const { parse } = require('csv-parse/sync');

function readCsv(file) {
  const content = fs.readFileSync(path.resolve(__dirname, '..', 'test-data', file), 'utf8');
  return parse(content, { columns: true, skip_empty_lines: true, trim: true });
}

module.exports = { readCsv };
