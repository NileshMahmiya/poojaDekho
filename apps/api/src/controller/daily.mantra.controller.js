import DailyMantra from "../models/daily.mantra.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  buildPaginationMeta,
  cleanString,
  escapeRegex,
  isValidObjectId,
  parsePagination,
  sendError,
  sendSuccess,
} from "../utils/apiResponse.js";

export const createDailyMantra = asyncHandler(async (req, res) => {
  const { mantra } = req.body || {};

  if (Array.isArray(mantra)) {
    const mantras = mantra
      .map((item) => ({ mantra: cleanString(item) }))
      .filter((item) => item.mantra.length >= 3);

    if (mantras.length === 0) {
      return sendError(res, 400, "Please provide at least one valid mantra");
    }

    const createdMantras = await DailyMantra.insertMany(mantras);
    return sendSuccess(res, 201, "Mantras created successfully", {
      totalCreated: createdMantras.length,
      mantras: createdMantras,
    });
  }

  const cleaned = cleanString(mantra);
  if (cleaned.length < 3) {
    return sendError(res, 400, "Mantra must be at least 3 characters long");
  }

  const dailyMantra = await DailyMantra.create({ mantra: cleaned });
  return sendSuccess(res, 201, "Daily mantra created successfully", {
    dailyMantra,
  });
});

export const fetchAllDailyMantras = asyncHandler(async (req, res) => {
  const paging = parsePagination(req.query, 10, 100);
  if (paging.error) return sendError(res, 400, paging.error);

  const search = cleanString(req.query.search);
  const query = search
    ? { mantra: { $regex: escapeRegex(search), $options: "i" } }
    : {};

  const [totalMantras, mantras] = await Promise.all([
    DailyMantra.countDocuments(query),
    DailyMantra.find(query)
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
  ]);

  return sendSuccess(
    res,
    200,
    mantras.length === 0
      ? search
        ? "No mantras found for this search"
        : "No mantras found"
      : "All daily mantras fetched successfully",
    {
      mantras,
      pagination: buildPaginationMeta({
        page: paging.page,
        limit: paging.limit,
        totalItems: totalMantras,
        totalKey: "totalMantras",
      }),
      search,
    }
  );
});

export const fetchSingleDailyMantra = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid mantra ID");
  }

  const mantra = await DailyMantra.findById(id);
  if (!mantra) {
    return sendError(res, 404, "Mantra not found");
  }

  return sendSuccess(res, 200, "Mantra fetched successfully", { mantra });
});

export const updateDailyMantra = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid mantra ID");
  }

  const cleaned = cleanString(req.body?.mantra);
  if (cleaned.length < 3) {
    return sendError(res, 400, "Mantra must be at least 3 characters long");
  }

  const dailyMantra = await DailyMantra.findById(id);
  if (!dailyMantra) {
    return sendError(res, 404, "Mantra not found");
  }

  const existing = await DailyMantra.findOne({
    mantra: cleaned,
    _id: { $ne: id },
  });
  if (existing) {
    return sendError(res, 409, "Mantra already exists");
  }

  dailyMantra.mantra = cleaned;
  await dailyMantra.save();

  return sendSuccess(res, 200, "Mantra updated successfully", { dailyMantra });
});

export const deleteDailyMantra = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid mantra ID");
  }

  const deleted = await DailyMantra.findByIdAndDelete(id);
  if (!deleted) {
    return sendError(res, 404, "Mantra not found");
  }

  return sendSuccess(res, 200, "Mantra deleted successfully");
});

export const fetchRandomDailyMantra = asyncHandler(async (_req, res) => {
  const result = await DailyMantra.aggregate([{ $sample: { size: 1 } }]);
  if (!result || result.length === 0) {
    return sendSuccess(res, 200, "No mantra found", { mantra: null });
  }

  return sendSuccess(res, 200, "Random mantra fetched successfully", {
    mantra: result[0],
  });
});
