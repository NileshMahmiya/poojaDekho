import mongoose from "mongoose";

const poojaCategorySchema = new mongoose.Schema(
  {
    categoryName: {
      type: String,
      required: [true, "Category name is required"],
      unique: true,
      trim: true,
      minlength: [2, "Category name must be at least 2 characters"],
      maxlength: [80, "Category name cannot exceed 80 characters"],
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },

    showOnHomepage: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

poojaCategorySchema.index({ createdAt: -1 });
poojaCategorySchema.index({ showOnHomepage: 1, createdAt: -1 });

const PoojaCategory = mongoose.model("PoojaCategory", poojaCategorySchema);

export default PoojaCategory;
