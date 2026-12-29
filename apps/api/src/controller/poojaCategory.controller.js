import PoojaCategory from "../models/poojaCategory.model.js";
import PoojaDetails from "../models/pooja.model.js";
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

const parseBoolean = (val) => {
  if (typeof val === "boolean") return val;
  if (typeof val === "string") {
    const normalized = val.trim().toLowerCase();
    if (normalized === "true" || normalized === "1") return true;
    if (normalized === "false" || normalized === "0") return false;
  }
  return undefined;
};

export const createPoojaCategory = asyncHandler(async (req, res) => {
  const categoryName = cleanString(req.body?.categoryName);
  const description = cleanString(req.body?.description);
  const showOnHomepage = parseBoolean(req.body?.showOnHomepage) ?? false;

  if (!categoryName || !description) {
    return sendError(res, 400, "Category name and description are required");
  }

  const existingCategory = await PoojaCategory.findOne({ categoryName });
  if (existingCategory) {
    return sendError(res, 409, "Category already exists");
  }

  const category = await PoojaCategory.create({
    categoryName,
    description,
    showOnHomepage,
  });

  return sendSuccess(res, 201, "Category created successfully", {
    data: category,
    category,
  });
});

export const fetchAllPoojaCategory = asyncHandler(async (req, res) => {
  const paging = parsePagination(req.query, 10, 100);
  if (paging.error) return sendError(res, 400, paging.error);

  const search = cleanString(req.query.search);
  const query = {};
  if (search) {
    query.categoryName = { $regex: escapeRegex(search), $options: "i" };
  }
  const homepageFlag = parseBoolean(req.query.showOnHomepage);
  if (homepageFlag !== undefined) {
    query.showOnHomepage = homepageFlag;
  }

  const [totalPoojaCategory, categories] = await Promise.all([
    PoojaCategory.countDocuments(query),
    PoojaCategory.find(query)
      .sort({ createdAt: -1 })
      .skip(paging.skip)
      .limit(paging.limit),
  ]);

  return sendSuccess(
    res,
    200,
    categories.length === 0
      ? search
        ? "No categories found for this search"
        : "No categories found"
      : "All categories fetched successfully",
    {
      categories,
      pagination: buildPaginationMeta({
        page: paging.page,
        limit: paging.limit,
        totalItems: totalPoojaCategory,
        totalKey: "totalPoojaCategory",
      }),
      search,
    }
  );
});

export const fetchSinglePoojaCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid category ID");
  }

  const category = await PoojaCategory.findById(id);
  if (!category) {
    return sendError(res, 404, "Pooja category not found");
  }

  return sendSuccess(res, 200, "Pooja category fetched successfully", {
    category,
  });
});

export const updatePoojaCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid category ID");
  }

  const category = await PoojaCategory.findById(id);
  if (!category) {
    return sendError(res, 404, "Pooja category not found");
  }

  if (req.body?.categoryName !== undefined) {
    const categoryName = cleanString(req.body.categoryName);
    if (!categoryName) {
      return sendError(res, 400, "Category name cannot be empty");
    }

    const existing = await PoojaCategory.findOne({
      categoryName,
      _id: { $ne: id },
    });
    if (existing) {
      return sendError(res, 409, "Category already exists");
    }
    category.categoryName = categoryName;
  }

  if (req.body?.description !== undefined) {
    const description = cleanString(req.body.description);
    if (!description) {
      return sendError(res, 400, "Description cannot be empty");
    }
    category.description = description;
  }

  if (req.body?.showOnHomepage !== undefined) {
    const flag = parseBoolean(req.body.showOnHomepage);
    if (flag === undefined) {
      return sendError(res, 400, "showOnHomepage must be a boolean");
    }
    category.showOnHomepage = flag;
  }

  await category.save();

  return sendSuccess(res, 200, "Pooja category updated successfully", {
    category,
  });
});

export const deletePoojaCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  if (!isValidObjectId(id)) {
    return sendError(res, 400, "Invalid category ID");
  }

  const linkedCount = await PoojaDetails.countDocuments({ poojaCategory: id });
  if (linkedCount > 0) {
    return sendError(
      res,
      409,
      `Cannot delete category while ${linkedCount} pooja(s) belong to it`
    );
  }

  const deleted = await PoojaCategory.findByIdAndDelete(id);
  if (!deleted) {
    return sendError(res, 404, "Pooja category not found");
  }

  return sendSuccess(res, 200, "Pooja category deleted successfully");
});
