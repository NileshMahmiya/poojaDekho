import apiClient from "./apiClient";

export const poojaService = {
  async getPoojas({ page = 1, limit = 6, search = "", category = "" } = {}) {
    const params = { page, limit };
    if (search) params.search = search;
    if (category) params.category = category;
    const { data } = await apiClient.get("/pooja-details/get-all-poojas", {
      params,
    });
    return data;
  },

  async getCategories({ page = 1, limit = 12 } = {}) {
    const { data } = await apiClient.get(
      "/poojaCategory/getAll-pooja-category",
      { params: { page, limit } }
    );
    return data;
  },

  async getRandomMantra() {
    const { data } = await apiClient.get("/daily-mantra/random-mantra");
    return data;
  },
};
