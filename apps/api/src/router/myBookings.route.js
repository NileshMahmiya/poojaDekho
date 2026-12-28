import { myBookings } from "../controller/myBookings.controller.js";

import express from "express"

const myBookingsRouter = express.Router()


myBookingsRouter.get("/my-bookings",myBookings )


export default myBookingsRouter