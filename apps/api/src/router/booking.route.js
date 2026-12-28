import express from "express";
import {
  bookPooja,
  fetchAllBookedPooja,
  updateBookedPoojaStatus,
} from "../controller/bookedPooja.controller.js";
import authMiddleware, {
  optionalAuthMiddleware,
} from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const bookingRouter = express.Router();

// Open to both guests and authenticated devotees
bookingRouter.post("/book-pooja", optionalAuthMiddleware, bookPooja);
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
