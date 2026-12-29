import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

export const app = express();

const allowedOrigins = (
  process.env.CORS_ORIGINS || "http://localhost:3000,http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// 1. Strict CORS allowlist with credentials support for HttpOnly cookies
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Accept",
      "X-Requested-With",
    ],
  })
);

// 2. Body parsers (retain rawBody for Razorpay webhook HMAC verification)
app.use(
  express.json({
    limit: "1mb",
    verify: (req, _res, buf) => {
      if (req.originalUrl?.startsWith("/api/v1/payment/webhook")) {
        req.rawBody = buf.toString("utf8");
      }
    },
  })
);
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

// 3. Static uploaded media (pooja images)
app.use("/uploads", express.static("uploads"));

// 4. API Routes
import PoojaCategoryRouter from "./router/poojaCategory.route.js";
import adminDashboardRouter from "./router/admin-dashboard.route.js";
import poojaDetailsRouter from "./router/poojaDetails.route.js";
import panchnagRouter from "./router/panchang.route.js";
import myBookingsRouter from "./router/myBookings.route.js";
import userRouter from "./router/user.route.js";
import authRouter from "./router/auth.route.js";
import bookingRouter from "./router/booking.route.js";
import Addressrouter from "./router/address.route.js";
import contactUsRouter from "./router/contactUs.route.js";
import searchRouter from "./router/citySearch.route.js";
import authMiddleware from "./middleware/auth.middleware.js";
import traceRouter from "./router/traceBooking.route.js";
import paymentRouter from "./router/payment.route.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";

app.use("/api/v1/poojaCategory", PoojaCategoryRouter);
app.use("/api/v1/admin", adminDashboardRouter);
app.use("/api/v1/pooja-details", poojaDetailsRouter);
app.use("/api/v1/panchang", panchnagRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/booking", bookingRouter);
app.use("/api/v1/payment", paymentRouter);
app.use("/api/v1/address", Addressrouter);
app.use("/api/v1/contact", contactUsRouter);
app.use("/api/v1/search", searchRouter);
app.use("/api/v1/myBookings", authMiddleware, myBookingsRouter);
app.use("/api/v1/trace", traceRouter);

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "PoojaDekho API is running",
  });
});

// 5. 404 & centralized error handler
app.use(notFoundHandler);
app.use(errorHandler);
