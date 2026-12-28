import { MEDIA_BASE_URL } from "../services/apiClient";

export const getMediaUrl = (filePath) => {
  if (!filePath) return null;
  if (filePath.startsWith("http://") || filePath.startsWith("https://")) {
    return filePath;
  }
  const normalized = filePath.replace(/\\/g, "/").replace(/^\/+/, "");
  return `${MEDIA_BASE_URL}/${normalized}`;
};

export const extractErrorMessage = (
  error,
  fallback = "Something went wrong. Please try again."
) => {
  return error?.response?.data?.message || error?.message || fallback;
};
