import express from "express";
import {
  bookPooja,
  fetchAllBookedPooja,
  updateBookedPoojaStatus,
} from "../controller/bookedPooja.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const bookingRouter = express.Router();

bookingRouter.post("/book-pooja", authMiddleware, bookPooja);
bookingRouter.get(
  "/get-all-booking",
  authMiddleware,
  authorization,
  fetchAllBookedPooja
);
bookingRouter.put(
  "/update-booking/:id",
  authMiddleware,
  authorization,
  updateBookedPoojaStatus
);

export default bookingRouter;
