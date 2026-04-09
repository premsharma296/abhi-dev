import rateLimit, { ipKeyGenerator } from "express-rate-limit";
function createRateLimitingMiddleware(options = {}) {
  const mode = options.mode ?? "development";
  const isProd = mode === "production";
  const isMocks = options.mocks ?? false;
  const maxMultiple = !isProd || isMocks ? 1e4 : 1;
  const rateLimitDefault = {
    windowMs: 60 * 1e3,
    limit: 1e3 * maxMultiple,
    standardHeaders: true,
    legacyHeaders: false,
    validate: { trustProxy: false },
    // Malicious users can spoof their IP address which means we should not default
    // to trusting req.ip when hosted on Fly.io. However, users cannot spoof Fly-Client-Ip.
    // When sitting behind a CDN such as cloudflare, replace fly-client-ip with the CDN
    // specific header such as cf-connecting-ip
    keyGenerator: (req) => {
      const flyClientIp = req.get("fly-client-ip");
      const ip = flyClientIp ?? req.ip ?? req.socket?.remoteAddress ?? "0.0.0.0";
      return ipKeyGenerator(ip);
    }
  };
  const strongestRateLimit = rateLimit({
    ...rateLimitDefault,
    limit: 10 * maxMultiple
  });
  const strongRateLimit = rateLimit({
    ...rateLimitDefault,
    limit: 100 * maxMultiple
  });
  const generalRateLimit = rateLimit(rateLimitDefault);
  return (req, res, next) => {
    const strongestNonGetPaths = [
      "/login",
      "/signup",
      "/forgot-password",
      "/reset-password",
      "/me/password",
      "/oauth/authorize",
      // Covers: /calls/admin, /cache/admin, /me/admin, /search/admin
      "/admin",
      "/resources/calls/save",
      "/resources/webauthn"
    ];
    if (req.method !== "GET" && req.method !== "HEAD") {
      if (strongestNonGetPaths.some((p) => req.path.includes(p))) {
        return strongestRateLimit(req, res, next);
      }
      return strongRateLimit(req, res, next);
    }
    const strongestGetPaths = [
      "/magic",
      "/discord/callback",
      "/signup",
      "/reset-password"
    ];
    if (strongestGetPaths.some((p) => req.path.includes(p))) {
      return strongestRateLimit(req, res, next);
    }
    return generalRateLimit(req, res, next);
  };
}
export {
  createRateLimitingMiddleware
};
//# sourceMappingURL=rate-limiting.js.map
