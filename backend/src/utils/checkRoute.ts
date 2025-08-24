import { NextFunction, Request, Response } from "express";

interface RequestCounter {
  [key: string]: number;
}
const requestCounter: RequestCounter = {};
export const requestCounterMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { method, path } = req;
  const key = `${method}:${path}`;
  requestCounter[key] = (requestCounter[key] || 0) + 1;

  console.log(`ROUTE COUNTER: ${key} -> ${requestCounter[key]}`);
  next();
};
