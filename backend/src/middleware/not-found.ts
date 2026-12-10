import type { RequestHandler } from "express";
import { HttpError } from "../utils/http-error.js";

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(new HttpError(404, "NOT_FOUND", "The requested resource was not found."));
};
