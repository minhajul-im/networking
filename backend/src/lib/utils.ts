import rateLimit from "express-rate-limit";
import helmet from "helmet";

export const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  message: "Too many requests, please try again later.",
});

export const corsOptions = {
  origin: ["http://localhost:3000", "https://filterbd.com"],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  maxAge: 86400,
  optionsSuccessStatus: 200,
};

export const helmetFn = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: [
        "'self'",
        "data:",
        "https://filterbd.com",
        "http://localhost:3000",
      ],
      mediaSrc: ["'self'", "https://filterbd.com", "http://localhost:3000"],
      connectSrc: ["'self'", "http://localhost:3000", "https://filterbd.com"],
    },
  },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  hsts: { maxAge: 31536000 },
});
