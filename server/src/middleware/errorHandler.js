/**
 * Returns a clean 404 JSON response for unmatched API routes.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

/**
 * Centralized Express error handler that maps Mongoose validation,
 * cast, and custom HTTP errors to consistent JSON responses.
 */
export function errorHandler(err, req, res, _next) {
  if (err.name === "ValidationError") {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      message: details[0] || "Validation failed.",
      errors: details,
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: `Invalid value provided for "${err.path}".`,
    });
  }

  const statusCode = err.statusCode || 500;
  const isServerError = statusCode >= 500;

  if (isServerError && process.env.NODE_ENV !== "test") {
    console.error("[Server Error]", err);
  }

  return res.status(statusCode).json({
    success: false,
    message: isServerError
      ? "An unexpected internal server error occurred."
      : err.message,
  });
}
