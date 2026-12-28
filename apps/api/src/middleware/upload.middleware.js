import multer from "multer";
import path from "path";
import fs from "fs";

const bookCoverPath = "uploads/bookcover";
const bookPdfPath = "uploads/bookPdfs";

// Create folders if they don't exist
fs.mkdirSync(bookCoverPath, { recursive: true });
fs.mkdirSync(bookPdfPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "bookCoverImage") {
      cb(null, bookCoverPath);
    } else if (file.fieldname === "bookPdf") {
      cb(null, bookPdfPath);
    } else {
      cb(new Error("Invalid file field"));
    }
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "bookCoverImage") {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed for book cover"));
    }
  }

  else if (file.fieldname === "bookPdf") {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  }

  else {
    cb(new Error("Invalid file field"));
  }
};

const uploadBookFiles = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20 MB
  },
});

export default uploadBookFiles;