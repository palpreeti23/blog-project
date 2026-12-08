import { api } from "../lib/api";

// Authentication against our own API (server/).
class AuthService {
  // Creates the account and logs it in (the API sets the session cookie).
  // Resolves with the new user; throws ApiError with a readable message.
  async createAccount({ email, password, name }) {
    return api("/auth/signup", {
      method: "POST",
      body: { email, password, name },
    });
  }

  // Resolves with the user; throws ApiError with a readable message.
  async login({ email, password }) {
    return api("/auth/login", {
      method: "POST",
      body: { email, password },
    });
  }

  async getCurrentUser() {
    try {
      return await api("/auth/me");
    } catch (error) {
      if (error?.code === 401) {
        return null;
      }
      console.log("authService :: getCurrentUser :: error", error);
      return null;
    }
  }

  async logOut() {
    try {
      await api("/auth/logout", { method: "POST" });
    } catch (error) {
      console.log("authService :: logOut :: error", error);
    }
  }
}

const authService = new AuthService();
export default authService;
