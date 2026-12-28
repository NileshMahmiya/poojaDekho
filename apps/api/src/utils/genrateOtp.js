import crypto from "crypto";

export const genrateOtp = () => {
  return crypto.randomInt(100000, 1000000);
};
