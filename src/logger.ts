import pino from 'pino';

const isProduction = import.meta.env.PROD;
const logLevel = process.env.LOG_LEVEL || (isProduction ? 'info' : 'debug');

// In development, pretty-print to console; in production, JSON logs to stdout
const logger = (() => {
  if (!isProduction) {
    return pino({
      level: logLevel,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
        },
      },
    });
  }

  return pino({
    level: logLevel,
    timestamp: () => `,"timestamp":"${new Date().toISOString()}"`,
  });
})();

export { logger };
