import apiClient from "./apiClient";

export const paymentService = {
  async getCheckoutSummary(bookingId) {
    const { data } = await apiClient.get("/payment/checkout-summary", {
      params: { bookingId: String(bookingId).trim() },
    });
    return data;
  },

  async createOrder(bookingId) {
    const { data } = await apiClient.post("/payment/create-order", {
      bookingId: String(bookingId).trim(),
    });
    return data;
  },

  async verifyPayment(payload) {
    const { data } = await apiClient.post("/payment/verify", payload);
    return data;
  },

  async markFailed(bookingId) {
    const { data } = await apiClient.post("/payment/mark-failed", {
      bookingId: String(bookingId).trim(),
    });
    return data;
  },
};
