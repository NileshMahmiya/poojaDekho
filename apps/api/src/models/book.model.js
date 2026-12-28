import mongoose from "mongoose";






const bookSchema = new mongoose.Schema(
  {
    bookTitle: {
      type: String,
      required: true,
      trim: true,
    },

    bookDescription: {
      type: String,
      required: true,
      trim: true,
    },

    bookCoverImage: {
      type: String,
      required: true,
    },

    bookPdfUrl: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;