const fs = require('fs');
const path = require('path');

const LOG_DIR = path.resolve(__dirname, '..', 'logs');
const LOG_FILE = path.join(LOG_DIR, 'test-run.log');

/**
 * Creates a logger for one test. Lines go to console, logs/test-run.log
 * and an in-memory buffer that the fixture attaches to the report.
 */
function createLogger(context = 'framework') {
  const buffer = [];
  const write = (level, message) => {
    const line = `${new Date().toISOString()} [${level}] [${context}] ${message}`;
    buffer.push(line);
    try {
      fs.mkdirSync(LOG_DIR, { recursive: true });
      fs.appendFileSync(LOG_FILE, line + '\n');
    } catch (_) { /* logging must never fail a test */ }
  };
  return {
    info: (m) => write('INFO', m),
    warn: (m) => write('WARN', m),
    error: (m) => write('ERROR', m),
    dump: () => buffer.join('\n'),
  };
}

module.exports = { createLogger, LOG_DIR, LOG_FILE };
