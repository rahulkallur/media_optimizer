import winston from "winston";
const { timestamp, colorize, json, combine } = winston.format;

export const logger = winston.createLogger({
  levels: winston.config.syslog.levels,
  level: process.env.LOG_LEVEL || "info",
  format: combine(timestamp(), json()), //winston.format.cli(),
  
  transports: [new winston.transports.Console()],
});
