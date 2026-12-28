import mongoose from "mongoose";

export const sendSuccess = (res, statusCode = 200, message = "Success", extra = {}) => {
  return res.status(statusCode).json({
    success: true,
    status: true,
    message,
    ...extra,
  });
};

export const sendError = (res, statusCode = 400, message = "Request failed", errors = undefined) => {
  const payload = {
    success: false,
    status: false,
    message,
  };
  if (errors !== undefined) {
    payload.errors = errors;
  }
  return res.status(statusCode).json(payload);
};

export const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const escapeRegex = (value = "") =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const cleanString = (value) =>
  typeof value === "string" ? value.trim() : "";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MOBILE_REGEX = /^[6-9]\d{9}$/;
export const PINCODE_REGEX = /^\d{6}$/;

/**
 * Safe bounded pagination parser.
 * Rejects invalid negative/zero numbers with { error }.
 */
export const parsePagination = (query = {}, defaultLimit = 10, maxLimit = 100) => {
  const rawPage = query.page !== undefined ? Number(query.page) : 1;
  const rawLimit = query.limit !== undefined ? Number(query.limit) : defaultLimit;

  if (!Number.isInteger(rawPage) || rawPage < 1) {
    return { error: "Page must be a positive integer" };
  }

  if (!Number.isInteger(rawLimit) || rawLimit < 1 || rawLimit > maxLimit) {
    return { error: `Limit must be an integer between 1 and ${maxLimit}` };
  }

  return {
    page: rawPage,
    limit: rawLimit,
    skip: (rawPage - 1) * rawLimit,
  };
};

export const buildPaginationMeta = ({ page, limit, totalItems, totalKey = "totalItems" }) => {
  const totalPages = Math.ceil(totalItems / limit) || 0;
  return {
    currentPage: page,
    limit,
    [totalKey]: totalItems,
    totalPages,
    hasNextPage: page < totalPages,
    hasPreviousPage: page > 1,
  };
};
