import asyncHandler from "../utils/asyncHandler.js";
import { cleanString, sendError, sendSuccess } from "../utils/apiResponse.js";

const citySeach = asyncHandler(async (req, res) => {
  const query = cleanString(req.query.query);

  if (!query || query.length < 2) {
    return sendError(res, 400, "City name must be at least 2 characters");
  }

  if (!process.env.GEOAPIFY_API_KEY) {
    return sendError(res, 503, "Location search service is not configured");
  }

  const url =
    `https://api.geoapify.com/v1/geocode/autocomplete` +
    `?text=${encodeURIComponent(query)}` +
    `&limit=5` +
    `&format=json` +
    `&apiKey=${process.env.GEOAPIFY_API_KEY}`;

  const response = await fetch(url);
  if (!response.ok) {
    return sendError(res, 502, "Failed to reach location search provider");
  }

  const data = await response.json();
  return sendSuccess(res, 200, "Locations fetched successfully", { data });
});

export default citySeach;
