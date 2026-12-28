import mongoose from "mongoose";

const poojaCategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const PoojaCategory = mongoose.model(
  "PoojaCategory",
  poojaCategorySchema
);

export default PoojaCategory;