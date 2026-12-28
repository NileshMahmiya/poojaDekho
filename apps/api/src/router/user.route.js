import express from "express";
import {
  createUser,
  deleteUser,
  fetchAllUsers,
  fetchSingleUser,
  updateMe,
  updateUser,
} from "../controller/user.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const userRouter = express.Router();

userRouter.post("/create-user", authMiddleware, authorization, createUser);
userRouter.put("/update-me", authMiddleware, updateMe);
userRouter.put("/update-user/:id", authMiddleware, updateUser);
userRouter.get("/get-all", authMiddleware, authorization, fetchAllUsers);
userRouter.get("/get-user/:id", authMiddleware, fetchSingleUser);
userRouter.delete("/delete-user/:id", authMiddleware, authorization, deleteUser);

export default userRouter;
