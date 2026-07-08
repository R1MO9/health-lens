import rateLimit from "express-rate-limit";

// In-memory is fine for a single-instance deployment — the goal here is to
// blunt naive brute-force attempts against login, not to be a production
// distributed rate limiter.
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    code: "RATE_LIMITED",
    message: "Too many login attempts. Please try again in a few minutes.",
  },
});
