const { createLogger, format, transports } = require('winston');
const { combine, timestamp, printf, colorize, json } = format;

// Custom text format for the terminal console
const consoleFormat = printf(({ level, message, timestamp }) => {
  return `${timestamp} [${level}]: ${message}`;
});

// Build the global application logger
const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info', // Default capture cutoff point
  transports: [
    // 1. Terminal Console Configuration
    new transports.Console({
      format: combine(
        colorize(),        // Give matching colors to log levels
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        consoleFormat      // Inject the text layout template
      )
    }),
    // 2. Error File Configuration
    new transports.File({
      filename: 'logs/error.log',
      level: 'error',      // Only capture severity level 'error' or worse
      format: combine(
        timestamp(),
        json()             // Save as raw queryable JSON structures
      )
    }),
    // 3. Combined App File Configuration
    new transports.File({
      filename: 'logs/combined.log',
      format: combine(
        timestamp(),
        json()
      )
    })
  ]
});

module.exports = logger;
