import apiClient from "./apiClient";

export const PANCHANG_CITIES = [
  { city: "Ujjain", state: "Madhya Pradesh", country: "India", latitude: 23.1765, longitude: 75.7885 },
  { city: "Varanasi", state: "Uttar Pradesh", country: "India", latitude: 25.3176, longitude: 82.9739 },
  { city: "New Delhi", state: "Delhi", country: "India", latitude: 28.6139, longitude: 77.209 },
  { city: "Jaipur", state: "Rajasthan", country: "India", latitude: 26.9124, longitude: 75.7873 },
  { city: "Mumbai", state: "Maharashtra", country: "India", latitude: 19.076, longitude: 72.8777 },
];

export const panchangService = {
  async getTodayPanchang(location = PANCHANG_CITIES[0]) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const date = `${yyyy}-${mm}-${dd}`;

    const { data } = await apiClient.get("/panchang/get-panchang", {
      params: {
        date,
        city: location.city,
        state: location.state,
        country: location.country,
        latitude: location.latitude,
        longitude: location.longitude,
      },
    });
    return data;
  },
};
