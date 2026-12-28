import { traceBooking } from "../controller/traceBooking.controller.js";



import express from "express"

const traceRouter= express.Router()


traceRouter.get("/trace", traceBooking)


export default traceRouter