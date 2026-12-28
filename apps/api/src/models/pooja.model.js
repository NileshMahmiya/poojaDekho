import mongoose from "mongoose";

const poojaDetailsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Pooja title is required"],
      unique: true,
      trim: true,
      minlength: [2, "Title must be at least 2 characters"],
      maxlength: [140, "Title cannot exceed 140 characters"],
    },

    poojaDescription: {
      type: String,
      required: [true, "Pooja description is required"],
      trim: true,
      maxlength: [5000, "Description cannot exceed 5000 characters"],
    },

    // Kept as String for compatibility with existing database records
    price: {
      type: String,
      required: [true, "Price is required"],
      trim: true,
      maxlength: [30, "Price value is too long"],
    },

    poojaThumbnail: {
      type: String,
      required: [true, "Pooja thumbnail is required"],
      trim: true,
    },

    poojaPhotos: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "At least one pooja photo is required",
      },
    },

    poojaCategory: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Pooja category is required"],
      ref: "PoojaCategory",
      index: true,
    },

    isMostSelling: {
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

poojaDetailsSchema.index({ createdAt: -1 });
poojaDetailsSchema.index({ poojaCategory: 1, createdAt: -1 });

const PoojaDetails = mongoose.model("PoojaDetails", poojaDetailsSchema);

export default PoojaDetails;
