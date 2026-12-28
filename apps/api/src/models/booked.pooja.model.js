import mongoose from "mongoose";

const bookingAddressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    addressLine1: {
      type: String,
      required: true,
      trim: true,
    },

    addressLine2: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    pincode: {
      type: String,
      required: true,
      trim: true,
    },

    country: {
      type: String,
      default: "India",
    },

    addressType: {
      type: String,
      enum: ["home", "work", "other"],
      default: "home",
    },
  },
  { _id: false }
);

const bookedPoojaSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    mobile: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
    },

    pooja: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "PoojaDetails",
    },

    status: {
      type: String,
      enum: ["pending", "processing", "completed", "cancelled"],
      default: "pending",
    },

    poojaDate: {
      type: Date,
      required: true,
    },

    address: {
      type: bookingAddressSchema,
      required: true,
    },
    bookingID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

  },
  {
    timestamps: true,
  }
);

const BookedPooja = mongoose.model(
  "BookedPooja",
  bookedPoojaSchema
);

export default BookedPooja;