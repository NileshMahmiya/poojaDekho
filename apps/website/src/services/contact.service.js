import apiClient from "./apiClient";

export const contactService = {
  async submitEnquiry(payload) {
    const { data } = await apiClient.post("/contact/add-enquiry", payload);
    return data;
  },
};
