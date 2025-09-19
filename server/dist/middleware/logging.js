"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logRequests = exports.requestId = exports.logger = void 0;
const pino_1 = __importDefault(require("pino"));
const uuid_1 = require("uuid");
exports.logger = (0, pino_1.default)({ level: process.env.LOG_LEVEL || 'info' });
const requestId = (req, res, next) => {
    const id = req.headers['x-request-id'] || (0, uuid_1.v4)();
    res.setHeader('X-Request-ID', id);
    req.id = id;
    next();
};
exports.requestId = requestId;
const logRequests = (req, _res, next) => {
    exports.logger.info({ id: req.id, method: req.method, url: req.url, ip: req.ip, ua: req.headers['user-agent'] }, 'request');
    next();
};
exports.logRequests = logRequests;
