import express from "express";
import {
  createPoojaDetails,
  deletePoojaDetails,
  fetchAllPoojaDetails,
  fetchMostSellingPoojas,
  fetchSinglePoojaDetails,
  updatePoojaDetails,
} from "../controller/poojaDetails.controller.js";
import uploadPoojaFiles from "../middleware/pooja-multer.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const poojaDetailsRouter = express.Router();

poojaDetailsRouter.post(
  "/create-pooja",
  authMiddleware,
  authorization,
  uploadPoojaFiles.fields([
    { name: "poojaThumbnail", maxCount: 1 },
    { name: "poojaPhotos", maxCount: 10 },
  ]),
  createPoojaDetails
);
poojaDetailsRouter.get("/most-selling", fetchMostSellingPoojas);
poojaDetailsRouter.get("/get-all-poojas", fetchAllPoojaDetails);
poojaDetailsRouter.get("/get-pooja/:id", fetchSinglePoojaDetails);
poojaDetailsRouter.put(
  "/update-pooja/:id",
  authMiddleware,
  authorization,
  uploadPoojaFiles.fields([
    { name: "poojaThumbnail", maxCount: 1 },
    { name: "poojaPhotos", maxCount: 10 },
  ]),
  updatePoojaDetails
);
poojaDetailsRouter.delete(
  "/delete-pooja/:id",
  authMiddleware,
  authorization,
  deletePoojaDetails
);

export default poojaDetailsRouter;
