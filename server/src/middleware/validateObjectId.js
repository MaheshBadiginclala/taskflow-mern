import mongoose from "mongoose";

/**
 * Validates that `:id` route parameters are valid MongoDB ObjectIds
 * before reaching controller logic.
 */
export function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID format.",
    });
  }
  return next();
}
