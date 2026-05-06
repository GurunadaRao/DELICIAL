import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import { randomUUID } from "crypto";
import { logger } from "./src/shared/utils/logger.js";
import {
  getMetricsContentType,
  getMetricsText,
  recordHttpRequest,
} from "./src/shared/monitoring/observability.js";
import {
  cartRoutes,
  chatRoutes,
  contactRoutes,
  orderRoutes,
  productRoutes,
  reservationRoutes,
  paymentRoutes,
} from "./src/presentation/routes/index.js";
import { authRoutes } from "./src/modules/auth/index.js";
import adminRoutes from "./src/presentation/routes/adminRoutes.js";
import { swaggerSpec } from "./src/docs/swagger.js";

dotenv.config();

if (!process.env.MONGO_URI) {
  process.env.MONGO_URI = "mongodb://localhost:27017/delicial";
  console.log("⚠️  MONGO_URI not found, using default");
}

const app = express();

// CORS configuration for production
const corsOptions = {
  origin:
    process.env.NODE_ENV === "production"
      ? [
          "https://delcial-f.vercel.app",
          "https://delicial.vercel.app",
          process.env.CLIENT_URL,
          "http://localhost:3000",
        ].filter(Boolean)
      : [
          "http://localhost:5173",
          "http://localhost:5174",
          "http://localhost:3000",
        ],
  credentials: true,
  optionsSuccessStatus: 200,
};

// Middlewares
app.use(cors(corsOptions));
app.use(
  helmet({
    crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  }),
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.use((req, res, next) => {
  req.requestId = randomUUID();
  res.setHeader("x-request-id", req.requestId);
  next();
});

const writeLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many requests, please try again later.",
    },
  },
});

const chatLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  limit: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "CHAT_RATE_LIMITED",
      message: "Too many chat requests, please slow down.",
    },
  },
});

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const durationMs = Date.now() - start;
    const route = req.route?.path
      ? `${req.baseUrl || ""}${req.route.path}`
      : req.originalUrl.split("?")[0];

    recordHttpRequest({
      method: req.method,
      route,
      statusCode: res.statusCode,
      durationMs,
    });

    logger.info("http_request", {
      requestId: req.requestId,
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs,
    });
  });
  next();
});

// Routes
app.use("/api/v1", writeLimiter);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/chat", chatLimiter, chatRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/cart", cartRoutes);
app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/reservations", reservationRoutes);
app.use("/api/v1/contact", contactRoutes);
app.use("/api/v1/payments", paymentRoutes);
app.use("/api/v1/admin", adminRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: "ok",
      service: "delicial-server",
      timestamp: new Date().toISOString(),
    },
  });
});

app.get("/ready", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  return res.status(connected ? 200 : 503).json({
    success: connected,
    data: {
      database: connected ? "connected" : "disconnected",
      timestamp: new Date().toISOString(),
    },
  });
});

app.get("/metrics", async (req, res, next) => {
  try {
    res.set("Content-Type", getMetricsContentType());
    res.send(await getMetricsText());
  } catch (error) {
    next(error);
  }
});

// Sample Route
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// Error handling middleware
app.use((err, req, res, next) => {
  logger.error("request_error", {
    requestId: req.requestId,
    method: req.method,
    path: req.originalUrl,
    message: err.message,
    errorName: err.name,
    errorCode: err.code || null,
  });

  if (err.name === "ValidationError") {
    return res.status(400).json({
      success: false,
      error: {
        code: "VALIDATION_ERROR",
        message: "Validation Error",
        details: Object.values(err.errors).map((e) => e.message),
        requestId: req.requestId,
      },
    });
  }

  if (err.name === "MongoError" && err.code === 11000) {
    return res.status(400).json({
      success: false,
      error: {
        code: "DUPLICATE_FIELD",
        message: "Duplicate field value entered",
        requestId: req.requestId,
      },
    });
  }

  res.status(err.status || 500).json({
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: err.message || "Internal Server Error",
      requestId: req.requestId,
    },
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.originalUrl} not found`,
      requestId: req.requestId,
    },
  });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    logger.info("mongodb_connected", {
      database: mongoose.connection.name,
      host: mongoose.connection.host,
    });

    // Start Server
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      logger.info("server_started", {
        port: PORT,
        url: `http://localhost:${PORT}`,
      });
    });
  })
  .catch((err) => {
    logger.error("mongodb_connection_failed", {
      message: err.message,
    });
    process.exit(1);
  });
