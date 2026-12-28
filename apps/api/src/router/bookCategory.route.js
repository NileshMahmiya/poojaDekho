import express from "express";
import {
  createBookCategory,
  deleteBookCategory,
  getAllBookCategories,
  getBookCategoryById,
  updateBookCategory,
} from "../controller/bookCategory.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const bookCategoryRouter = express.Router();

bookCategoryRouter.post(
  "/create-book-category",
  authMiddleware,
  authorization,
  createBookCategory
);
bookCategoryRouter.put(
  "/update-book-category/:id",
  authMiddleware,
  authorization,
  updateBookCategory
);
bookCategoryRouter.delete(
  "/delete-book-category/:id",
  authMiddleware,
  authorization,
  deleteBookCategory
);
bookCategoryRouter.get("/get-all-book-category", getAllBookCategories);
bookCategoryRouter.get("/get-single-book-category/:id", getBookCategoryById);

export default bookCategoryRouter;
