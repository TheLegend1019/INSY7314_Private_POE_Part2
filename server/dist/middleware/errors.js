"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const logging_1 = require("./logging");
const errorHandler = (err, req, res, _next) => {
    logging_1.logger.error({ err: err?.message, stack: err?.stack, path: req.path }, 'unhandled error');
    res.status(500).json({ error: 'Internal Server Error' });
};
exports.errorHandler = errorHandler;
