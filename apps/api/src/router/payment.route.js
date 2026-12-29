import express from "express";
import {
  createRazorpayOrder,
  getCheckoutSummary,
  handleRazorpayWebhook,
  markPaymentFailed,
  verifyRazorpayPayment,
} from "../controller/payment.controller.js";

const paymentRouter = express.Router();

// Open to both guests and authenticated devotees (booking reference required)
paymentRouter.get("/checkout-summary", getCheckoutSummary);
paymentRouter.post("/create-order", createRazorpayOrder);
paymentRouter.post("/verify", verifyRazorpayPayment);
paymentRouter.post("/mark-failed", markPaymentFailed);
paymentRouter.post("/webhook", handleRazorpayWebhook);

export default paymentRouter;
