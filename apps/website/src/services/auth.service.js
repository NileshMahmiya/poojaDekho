import apiClient from "./apiClient";

export const authService = {
  async signUp({ fullName, email, password }) {
    const { data } = await apiClient.post("/auth/sign-up", {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
    });
    return data;
  },

  async login({ email, password, rememberMe = false }) {
    const { data } = await apiClient.post("/auth/login", {
      email: email.trim().toLowerCase(),
      password,
      rememberMe: Boolean(rememberMe),
    });
    return data;
  },

  async logout() {
    const { data } = await apiClient.post("/auth/logout");
    return data;
  },

  async getMe() {
    const { data } = await apiClient.get("/auth/me");
    return data;
  },

  async forgotPassword({ email }) {
    const { data } = await apiClient.post("/auth/forgot-password", {
      email: email.trim().toLowerCase(),
    });
    return data;
  },

  async resendOtp({ email }) {
    const { data } = await apiClient.post("/auth/resend-otp", {
      email: email.trim().toLowerCase(),
    });
    return data;
  },

  async verifyOtp({ email, otp }) {
    const { data } = await apiClient.post("/auth/verify-otp", {
      email: email.trim().toLowerCase(),
      otp: String(otp).trim(),
    });
    return data;
  },

  async resetPassword({ resetToken, newPassword, confirmNewPassword }) {
    const { data } = await apiClient.post("/auth/reset-password", {
      resetToken,
      newPassword,
      confirmNewPassword,
    });
    return data;
  },

  async changePassword({ currentPassword, newPassword, confirmNewPassword }) {
    const { data } = await apiClient.post("/auth/change-password", {
      currentPassword,
      newPassword,
      confirmNewPassword,
    });
    return data;
  },

  async updateMe({ fullName, email }) {
    const { data } = await apiClient.put("/user/update-me", {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
    });
    return data;
  },
};
