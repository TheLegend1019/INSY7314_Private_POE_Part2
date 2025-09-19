import fs from 'fs';
import https from 'https';
import app from './app';

const keyPath = process.env.HTTPS_KEY || './infra/localhost-key.pem';
const certPath = process.env.HTTPS_CERT || './infra/localhost.pem';

const options = {
  key: fs.readFileSync(keyPath),
  cert: fs.readFileSync(certPath)
};

const PORT = process.env.PORT ? Number(process.env.PORT) : 3443;
https.createServer(options, app).listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`HTTPS server listening on ${PORT}`);
});
