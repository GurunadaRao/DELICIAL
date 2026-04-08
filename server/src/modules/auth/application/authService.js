import { tokenService } from "./tokenService.js";

export const authService = {
  async signup() {
    return {
      message: "Signup will be implemented in Phase 2",
    };
  },
  async login() {
    return {
      message: "Login will be implemented in Phase 2",
    };
  },
  async googleLogin() {
    return tokenService.issuePlaceholderTokens({ email: "" });
  },
};
