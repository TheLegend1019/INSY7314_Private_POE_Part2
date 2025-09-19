declare module 'express-slow-down' {
  import { RequestHandler } from 'express';
  interface Options {
    windowMs?: number;
    delayAfter?: number;
    delayMs?: number | ((used: number) => number);
  }
  function slowDown(options?: Options): RequestHandler;
  export default slowDown;
}
