
import express from "express";

import {
  createPoojaDetails,
  fetchAllPoojaDetails,
  fetchSinglePoojaDetails,
  updatePoojaDetails,
  deletePoojaDetails,
} from "../controller/poojaDetails.controller.js";

import uploadPoojaFiles from "../middleware/pooja-multer.js";

const poojaDetailsRouter = express.Router();

poojaDetailsRouter.post(
  "/create-pooja",
  uploadPoojaFiles.fields([
    {
      name: "poojaThumbnail",
      maxCount: 1,
    },
    {
      name: "poojaPhotos",
      maxCount: 10,
    },
  ]),
  createPoojaDetails
);

poojaDetailsRouter.get(
  "/get-all-poojas",
  fetchAllPoojaDetails
);

poojaDetailsRouter.get(
  "/get-pooja/:id",
  fetchSinglePoojaDetails
);

poojaDetailsRouter.put(
  "/update-pooja/:id",
  uploadPoojaFiles.fields([
    {
      name: "poojaThumbnail",
      maxCount: 1,
    },
    {
      name: "poojaPhotos",
      maxCount: 10,
    },
  ]),
  updatePoojaDetails
);

poojaDetailsRouter.delete(
  "/delete-pooja/:id",
  deletePoojaDetails
);

export default poojaDetailsRouter;

