/**
 * Wraps async Express handlers so rejected promises always flow
 * to the centralized error-handling middleware.
 */
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;
