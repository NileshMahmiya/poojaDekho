import apiClient from "./apiClient";

export const searchService = {
  async searchLocations(query) {
    const { data } = await apiClient.get("/search/search", {
      params: { query: query.trim() },
    });
    const results = data?.data?.results || data?.results || [];
    return results.map((item) => ({
      city:
        item.city ||
        item.county ||
        item.state_district ||
        item.name ||
        item.formatted,
      state: item.state || "",
      country: item.country || "India",
      latitude: item.lat,
      longitude: item.lon,
      label: item.formatted || [item.city, item.state, item.country].filter(Boolean).join(", "),
    }));
  },
};
