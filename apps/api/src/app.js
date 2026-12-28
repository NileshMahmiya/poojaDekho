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
      // Allow server-to-server / curl / Postman requests without an Origin header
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

// 2. Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Static files
app.use("/uploads", express.static("uploads"));

// 4. Routes
import PoojaCategoryRouter from "./router/poojaCategory.route.js";
import BookRouter from "./router/book.route.js";
import adminDashboardRouter from "./router/admin-dashboard.route.js";
import quantityTypeRouter from "./router/item-qt-type.route.js";
import samagriItemsRouter from "./router/samagri-items.route.js";
import poojaDetailsRouter from "./router/poojaDetails.route.js";
import dailyMantraRouter from "./router/daily-mantra.route.js";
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
import samagriListRouter from "./router/samagriList.route.js";
import bookCategoryRouter from "./router/bookCategory.route.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";

app.use("/api/v1/poojaCategory", PoojaCategoryRouter);
app.use("/api/v1/book", BookRouter);
app.use("/api/v1/admin", adminDashboardRouter);
app.use("/api/v1/qt-type", quantityTypeRouter);
app.use("/api/v1/samagri-item", samagriItemsRouter);
app.use("/api/v1/pooja-details", poojaDetailsRouter);
app.use("/api/v1/daily-mantra", dailyMantraRouter);
app.use("/api/v1/panchang", panchnagRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/booking", bookingRouter);
app.use("/api/v1/address", Addressrouter);
app.use("/api/v1/contact", contactUsRouter);
app.use("/api/v1/search", searchRouter);
app.use("/api/v1/myBookings", authMiddleware, myBookingsRouter);
app.use("/api/v1/trace", traceRouter);
app.use("/api/v1/samagriList", samagriListRouter);
app.use("/api/v1/book-category", bookCategoryRouter);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "PoojaDekho API is running",
  });
});

// 5. 404 & global error handling
app.use(notFoundHandler);
app.use(errorHandler);
