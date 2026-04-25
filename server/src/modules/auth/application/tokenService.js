import { signAccessToken, verifyToken } from "../../../shared/security/jwt.js";
import { env } from "../../../shared/config/env.js";
import { randomUUID } from "crypto";

const toPayload = (user) => ({
  sub: String(user._id),
  email: user.email,
  role: user.role,
});

export const tokenService = {
  issueAccessToken(user) {
    const jti = randomUUID();
    const token = signAccessToken(
      {
        ...toPayload(user),
        typ: "access",
        jti,
      },
      env.jwtSecret,
      env.jwtAccessExpiry,
    );

    return { token, jti };
  },

  issueRefreshToken(user) {
    const jti = randomUUID();
    const token = signAccessToken(
      {
        ...toPayload(user),
        typ: "refresh",
        jti,
      },
      env.jwtRefreshSecret,
      env.jwtRefreshExpiry,
    );

    return { token, jti };
  },

  issueTokenPair(user) {
    const access = this.issueAccessToken(user);
    const refresh = this.issueRefreshToken(user);

    return {
      accessToken: access.token,
      refreshToken: refresh.token,
      accessTokenJti: access.jti,
      refreshTokenJti: refresh.jti,
    };
  },

  verifyAccessToken(token) {
    return verifyToken(token, env.jwtSecret);
  },

  verifyRefreshToken(token) {
    return verifyToken(token, env.jwtRefreshSecret);
  },
};
