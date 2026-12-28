
import multer from "multer";
import path from "path";
import fs from "fs";

const poojaThumbnailPath = "uploads/pooja/thumbnail";
const poojaPhotosPath = "uploads/pooja/photos";

fs.mkdirSync(poojaThumbnailPath, { recursive: true });
fs.mkdirSync(poojaPhotosPath, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "poojaThumbnail") {
      cb(null, poojaThumbnailPath);
    } else if (file.fieldname === "poojaPhotos") {
      cb(null, poojaPhotosPath);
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
  if (
    file.fieldname === "poojaThumbnail" ||
    file.fieldname === "poojaPhotos"
  ) {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  } else {
    cb(new Error("Invalid file field"));
  }
};

const uploadPoojaFiles = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,
  },
});

export default uploadPoojaFiles;

