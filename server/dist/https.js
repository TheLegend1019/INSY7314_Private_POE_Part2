"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const https_1 = __importDefault(require("https"));
const app_1 = __importDefault(require("./app"));
const keyPath = process.env.HTTPS_KEY || './infra/localhost-key.pem';
const certPath = process.env.HTTPS_CERT || './infra/localhost.pem';
const options = {
    key: fs_1.default.readFileSync(keyPath),
    cert: fs_1.default.readFileSync(certPath)
};
const PORT = process.env.PORT ? Number(process.env.PORT) : 3443;
https_1.default.createServer(options, app_1.default).listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`HTTPS server listening on ${PORT}`);
});
