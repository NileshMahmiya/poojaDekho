import apiClient from "./apiClient";

export const DEFAULT_LOCATION = {
  city: "Ujjain",
  state: "Madhya Pradesh",
  country: "India",
  latitude: 23.1765,
  longitude: 75.7885,
};

export const PANCHANG_CITIES = [
  DEFAULT_LOCATION,
  { city: "Varanasi", state: "Uttar Pradesh", country: "India", latitude: 25.3176, longitude: 82.9739 },
  { city: "New Delhi", state: "Delhi", country: "India", latitude: 28.6139, longitude: 77.209 },
  { city: "Jaipur", state: "Rajasthan", country: "India", latitude: 26.9124, longitude: 75.7873 },
  { city: "Mumbai", state: "Maharashtra", country: "India", latitude: 19.076, longitude: 72.8777 },
];

export const getTodayIsoIST = () => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const pick = (type) => parts.find((p) => p.type === type)?.value;
  return `${pick("year")}-${pick("month")}-${pick("day")}`;
};

export const panchangService = {
  async getPanchang({
    date = getTodayIsoIST(),
    location = DEFAULT_LOCATION,
    lang = "en",
  } = {}) {
    const { data } = await apiClient.get("/panchang/get-panchang", {
      params: {
        date,
        city: location.city,
        state: location.state || "",
        country: location.country || "India",
        latitude: location.latitude,
        longitude: location.longitude,
        lang: lang === "hi" ? "hi" : "en",
      },
    });
    return data;
  },
};
