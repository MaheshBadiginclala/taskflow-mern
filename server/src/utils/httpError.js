/**
 * Creates an Error instance with an HTTP status code for centralized handling.
 */
export function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

/**
 * Escapes special regex characters in user-supplied search strings.
 */
export function escapeRegex(value = "") {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
