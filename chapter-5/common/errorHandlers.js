// 404 for unknown routes
export function notFound(req, res) {
  res.status(404).json({
    error: { code: "NOT_FOUND", message: "Route not found", details: null },
  });
}

// global error handler - always returns { error: { code, message, details } }
export function errorHandler(err, req, res, next) {
  res.status(err.statusCode || 500).json({
    error: {
      code: err.code || "INTERNAL_ERROR",
      message: err.message,
      details: err.details || null,
    },
  });
}
