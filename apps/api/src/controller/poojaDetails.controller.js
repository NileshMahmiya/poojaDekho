import fs from "fs/promises";
import PoojaDetails from "../models/pooja.model.js";
import PoojaCategory from "../models/poojaCategory.model.js";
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

const safeUnlink = async (filePath) => {
  if (!filePath) return;
  try {
    await fs.unlink(filePath);
  } catch {
    // Missing file on disk should not abort DB updates
  }
};

const parseBoolean = (val) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    return val.trim().toLowerCase() === "true" || val.trim() === "1";
  }
  return false;
};

export const createPoojaDetails = asyncHandler(async (req, res) => {
  const title = cleanString(req.body?.title);
  const poojaDescription = cleanString(req.body?.poojaDescription);
  const price = cleanString(req.body?.price);
  const poojaCategory = cleanString(req.body?.poojaCategory);
  const isMostSelling = parseBoolean(req.body?.isMostSelling);

  if (!title || !poojaDescription || !price || !poojaCategory) {
    return sendError(
      res,
      400,
      "Title, description, price, and pooja category are required"
    );
  }

  if (!isValidObjectId(poojaCategory)) {
    return sendError(res, 400, "Invalid pooja category ID");
  }

  const category = await PoojaCategory.findById(poojaCategory);
  if (!category) {
    return sendError(res, 404, "Pooja category not found");
  }

  const thumbnailFile = req.files?.poojaThumbnail?.[0];
  const photoFiles = req.files?.poojaPhotos || [];

  if (!thumbnailFile) {
    return sendError(res, 400, "Pooja thumbnail is required");
  }
  if (photoFiles.length === 0) {
    return sendError(res, 400, "At least one pooja photo is required");
  }

  const existingPooja = await PoojaDetails.findOne({ title });
  if (existingPooja) {
    return sendError(res, 409, "Pooja with this title already exists");
  }

  const pooja = await PoojaDetails.create({
    title,
    poojaDescription,
    price,
    poojaThumbnail: thumbnailFile.path,
    poojaPhotos: photoFiles.map((file) => file.path),
    poojaCategory,
    isMostSelling,
  });

  return sendSuccess(res, 201, "Pooja created successfully", { pooja });
});

export const fetchAllPoojaDetails = asyncHandler(async (req, res) => {
  const paging = parsePagination(req.query, 10, 100);
  if (paging.error) return sendError(res, 400, paging.error);

  const search = cleanString(req.query.search);
  const category = cleanString(req.query.category);

  const query = {};
  if (search) {
    const safe = escapeRegex(search);
    query.$or = [
      { title: { $regex: safe, $options: "i" } },
      { poojaDescription: { $regex: safe, $options: "i" } },
      { price: { $regex: safe, $options: "i" } },
    ];
  }

  if (category) {
    if (!isValidObjectId(category)) {
      return sendError(res, 400, "Invalid category ID filter");
    }
    query.poojaCategory = category;
  }

  const [totalPoojas, poojas] = await Promise.all([
    PoojaDetails.countDocuments(query),
    PoojaDetails.find(query)
      .populate("poojaCategory", "categoryName description")
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
  ]);

  return sendSuccess(
    res,
    200,
    poojas.length === 0
      ? search
        ? "No poojas found for this search"
        : "No poojas found"
      : "All poojas fetched successfully",
    {
      poojas,
      pagination: buildPaginationMeta({
        page: paging.page,
        limit: paging.limit,
        totalItems: totalPoojas,
        totalKey: "totalPoojas",
      }),
      search,
    }
  );
});

export const fetchMostSellingPoojas = asyncHandler(async (req, res) => {
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 12, 1), 30);

  const poojas = await PoojaDetails.find({ isMostSelling: true })
    .populate("poojaCategory", "categoryName description")
    .sort({ updatedAt: -1, createdAt: -1 })
    .limit(limit);

  return sendSuccess(
    res,
    200,
    poojas.length === 0
      ? "No most-selling poojas marked yet"
      : "Most-selling poojas fetched successfully",
    { poojas }
  );
});

export const fetchSinglePoojaDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid pooja ID");
  }

  const pooja = await PoojaDetails.findById(id).populate(
    "poojaCategory",
    "categoryName description"
  );
  if (!pooja) {
    return sendError(res, 404, "Pooja not found");
  }

  return sendSuccess(res, 200, "Pooja fetched successfully", { pooja });
});

export const updatePoojaDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid pooja ID");
  }

  const pooja = await PoojaDetails.findById(id);
  if (!pooja) {
    return sendError(res, 404, "Pooja not found");
  }

  if (req.body?.title !== undefined) {
    const title = cleanString(req.body.title);
    if (!title) return sendError(res, 400, "Title cannot be empty");
    const existing = await PoojaDetails.findOne({ title, _id: { $ne: id } });
    if (existing) {
      return sendError(res, 409, "Another pooja with this title already exists");
    }
    pooja.title = title;
  }

  if (req.body?.poojaDescription !== undefined) {
    const desc = cleanString(req.body.poojaDescription);
    if (!desc) return sendError(res, 400, "Description cannot be empty");
    pooja.poojaDescription = desc;
  }

  if (req.body?.price !== undefined) {
    const price = cleanString(req.body.price);
    if (!price) return sendError(res, 400, "Price cannot be empty");
    pooja.price = price;
  }

  if (req.body?.poojaCategory !== undefined) {
    const catId = cleanString(req.body.poojaCategory);
    if (!isValidObjectId(catId)) {
      return sendError(res, 400, "Invalid pooja category ID");
    }
    const category = await PoojaCategory.findById(catId);
    if (!category) return sendError(res, 404, "Pooja category not found");
    pooja.poojaCategory = catId;
  }

  if (req.body?.isMostSelling !== undefined) {
    pooja.isMostSelling = parseBoolean(req.body.isMostSelling);
  }

  if (req.files?.poojaThumbnail?.[0]) {
    const oldThumb = pooja.poojaThumbnail;
    pooja.poojaThumbnail = req.files.poojaThumbnail[0].path;
    await safeUnlink(oldThumb);
  }

  if (req.files?.poojaPhotos?.length > 0) {
    const oldPhotos = pooja.poojaPhotos || [];
    pooja.poojaPhotos = req.files.poojaPhotos.map((file) => file.path);
    await Promise.all(oldPhotos.map(safeUnlink));
  }

  await pooja.save();

  return sendSuccess(res, 200, "Pooja updated successfully", { pooja });
});

export const deletePoojaDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid pooja ID");
  }

  const pooja = await PoojaDetails.findById(id);
  if (!pooja) {
    return sendError(res, 404, "Pooja not found");
  }

  await PoojaDetails.findByIdAndDelete(id);
  await Promise.all([
    safeUnlink(pooja.poojaThumbnail),
    ...(pooja.poojaPhotos || []).map(safeUnlink),
  ]);

  return sendSuccess(res, 200, "Pooja deleted successfully");
});
