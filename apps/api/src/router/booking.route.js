import express from "express";

import { bookPooja,  fetchAllBookedPooja, updateBookedPoojaStatus} from "../controller/bookedPooja.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const bookingRouter = express.Router()


bookingRouter.post("/book-pooja",authMiddleware, bookPooja);
bookingRouter.get("/get-all-booking", fetchAllBookedPooja)
bookingRouter.put("/update-booking/:id", updateBookedPoojaStatus)


export default bookingRouter