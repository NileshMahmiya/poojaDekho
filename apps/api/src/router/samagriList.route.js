import express from "express";
import {
  addList,
  deleteList,
  fetchAllLists,
  fetchSingleList,
  updateList,
} from "../controller/samgriList.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const samagriListRouter = express.Router();

samagriListRouter.post("/add-list", authMiddleware, authorization, addList);
samagriListRouter.get("/get-all", fetchAllLists);
samagriListRouter.get("/get-single/:id", fetchSingleList);
samagriListRouter.put(
  "/update-list/:id",
  authMiddleware,
  authorization,
  updateList
);
samagriListRouter.delete(
  "/delete-list/:id",
  authMiddleware,
  authorization,
  deleteList
);

export default samagriListRouter;
