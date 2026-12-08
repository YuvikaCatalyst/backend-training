import { z } from "zod";
import AppError from "./AppError.js";

export default function validate(schema, target) {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const fieldErrors = z.flattenError(result.error).fieldErrors;
      return next(new AppError(`Invalid ${target}`, 400, "VALIDATION_ERROR", fieldErrors));
    }

    req[target] = result.data;
    next();
  };
}
