import express from "express";
import {
  createPoojaCategory,
  deletePoojaCategory,
  fetchAllPoojaCategory,
  fetchSinglePoojaCategory,
  updatePoojaCategory,
} from "../controller/poojaCategory.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const PoojaCategoryRouter = express.Router();

PoojaCategoryRouter.post(
  "/create-pooja-category",
  authMiddleware,
  authorization,
  createPoojaCategory
);
PoojaCategoryRouter.get("/getAll-pooja-category", fetchAllPoojaCategory);
PoojaCategoryRouter.get("/get-pooja-category/:id", fetchSinglePoojaCategory);
PoojaCategoryRouter.put(
  "/update-pooja-category/:id",
  authMiddleware,
  authorization,
  updatePoojaCategory
);
PoojaCategoryRouter.delete(
  "/delete-pooja-category/:id",
  authMiddleware,
  authorization,
  deletePoojaCategory
);

export default PoojaCategoryRouter;
