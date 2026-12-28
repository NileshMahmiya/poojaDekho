import mongoose from "mongoose";

const userAddressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User reference is required"],
      index: true,
    },

    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: 100,
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      maxlength: 20,
    },

    addressLine1: {
      type: String,
      required: [true, "Address line 1 is required"],
      trim: true,
      maxlength: 250,
    },

    addressLine2: {
      type: String,
      trim: true,
      maxlength: 250,
    },

    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      maxlength: 100,
    },

    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
      maxlength: 100,
    },

    pincode: {
      type: String,
      required: [true, "Pincode is required"],
      trim: true,
      maxlength: 12,
    },

    country: {
      type: String,
      default: "India",
      trim: true,
      maxlength: 80,
    },

    addressType: {
      type: String,
      enum: ["home", "work", "other"],
      default: "home",
    },

    isDefault: {
      type: Boolean,
      default: false,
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

userAddressSchema.index({ user: 1, isDefault: -1, createdAt: -1 });

const UserAddress = mongoose.model("UserAddress", userAddressSchema);

export default UserAddress;
