import express from "express";
import {
  createSamagriItem,
  deleteSamagriItem,
  fetchAllSamagriItems,
  fetchSingleSamagriItem,
  updateSamagriItem,
} from "../controller/samagri-item.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const samagriItemsRouter = express.Router();

samagriItemsRouter.post(
  "/create-samagri-items",
  authMiddleware,
  authorization,
  createSamagriItem
);
samagriItemsRouter.get("/get-all-items", fetchAllSamagriItems);
samagriItemsRouter.get("/get-item/:id", fetchSingleSamagriItem);
samagriItemsRouter.put(
  "/update-item/:id",
  authMiddleware,
  authorization,
  updateSamagriItem
);
samagriItemsRouter.delete(
  "/delete-item/:id",
  authMiddleware,
  authorization,
  deleteSamagriItem
);

export default samagriItemsRouter;
