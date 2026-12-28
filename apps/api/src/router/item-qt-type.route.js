import express from "express";
import {
  createQuantityType,
  deleteQuantityType,
  fetchAllQuantityTypes,
  fetchSingleQuantityType,
  updateQuantityType,
} from "../controller/item-qt-type.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const quantityTypeRouter = express.Router();

quantityTypeRouter.post(
  "/create-quantity-type",
  authMiddleware,
  authorization,
  createQuantityType
);
quantityTypeRouter.get("/get-all-quantity-types", fetchAllQuantityTypes);
quantityTypeRouter.get("/get-quantity-type/:id", fetchSingleQuantityType);
quantityTypeRouter.put(
  "/update-quantity-type/:id",
  authMiddleware,
  authorization,
  updateQuantityType
);
quantityTypeRouter.delete(
  "/delete-quantity-type/:id",
  authMiddleware,
  authorization,
  deleteQuantityType
);

export default quantityTypeRouter;
