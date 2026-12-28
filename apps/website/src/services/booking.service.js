import apiClient from "./apiClient";

export const bookingService = {
  async bookPooja(payload) {
    const { data } = await apiClient.post("/booking/book-pooja", payload);
    return data;
  },

  async getMyBookings() {
    const { data } = await apiClient.get("/myBookings/my-bookings");
    return data;
  },

  async traceBooking(bookingId) {
    const { data } = await apiClient.get("/trace/trace", {
      params: { bookingId: String(bookingId).trim() },
    });
    return data;
  },
};
