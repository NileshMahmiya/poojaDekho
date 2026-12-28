import express from "express";
import {
  contactUs,
  fetchAllContactUs,
  updateContactUs,
} from "../controller/contact-us.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const contactUsRouter = express.Router();

contactUsRouter.post("/add-enquiry", contactUs);
contactUsRouter.get(
  "/fetch-all-inquiry",
  authMiddleware,
  authorization,
  fetchAllContactUs
);
contactUsRouter.put(
  "/update-inquiry/:id",
  authMiddleware,
  authorization,
  updateContactUs
);

export default contactUsRouter;
