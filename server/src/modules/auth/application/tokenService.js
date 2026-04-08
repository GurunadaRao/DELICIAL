export const tokenService = {
  issuePlaceholderTokens(user) {
    return {
      accessToken: "phase-2-access-token",
      refreshToken: "phase-2-refresh-token",
      user: {
        email: user?.email || "",
      },
    };
  },
};
