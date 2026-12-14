const fs = require('fs');
const path = require('path');
const { createLogger, format, transports } = require('winston');
const env = require('./env');

const logTransports = [
  new transports.Console({
    silent: env.isTest,
    format: env.isProduction
      ? format.combine(format.timestamp(), format.errors({ stack: true }), format.json())
      : format.combine(
          format.colorize(),
          format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss.SSS' }),
          format.printf(({ timestamp, level, message, ...meta }) => {
            const extra = Object.keys(meta).length ? ` ${JSON.stringify(meta)}` : '';
            return `${timestamp} [${level}]: ${message}${extra}`;
          }),
        ),
  }),
];

if (env.logToFile && !env.isTest) {
  const dir = path.resolve(process.cwd(), env.logDir);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  logTransports.push(
    new transports.File({
      filename: path.join(dir, 'error.log'),
      level: 'error',
      maxsize: 5 * 1024 * 1024,
      maxFiles: 5,
    }),
    new transports.File({
      filename: path.join(dir, 'combined.log'),
      maxsize: 10 * 1024 * 1024,
      maxFiles: 5,
    }),
  );
}

const logger = createLogger({
  level: env.logLevel,
  defaultMeta: {
    service: env.appName,
    version: env.appVersion,
    environment: env.nodeEnv,
  },
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.splat(),
    format.json(),
  ),
  transports: logTransports,
  exitOnError: false,
});

logger.stream = {
  write: (message) => {
    logger.http(message.trim());
  },
};

module.exports = logger;
