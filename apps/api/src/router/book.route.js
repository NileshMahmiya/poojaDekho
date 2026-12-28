import express from "express";
import uploadBookFiles from "../middleware/upload.middleware.js";
import {
  createBook,
  deleteBook,
  fetchAllBooks,
  fetchSingleBook,
  updateBook,
} from "../controller/book.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const BookRouter = express.Router();

BookRouter.post(
  "/create-book",
  authMiddleware,
  authorization,
  uploadBookFiles.fields([
    { name: "bookCoverImage", maxCount: 1 },
    { name: "bookPdf", maxCount: 1 },
  ]),
  createBook
);
BookRouter.get("/get-all-books", fetchAllBooks);
BookRouter.get("/get-book/:id", fetchSingleBook);
BookRouter.put(
  "/update-book/:id",
  authMiddleware,
  authorization,
  uploadBookFiles.fields([
    { name: "bookCoverImage", maxCount: 1 },
    { name: "bookPdf", maxCount: 1 },
  ]),
  updateBook
);
BookRouter.delete(
  "/delete-book/:id",
  authMiddleware,
  authorization,
  deleteBook
);

export default BookRouter;
