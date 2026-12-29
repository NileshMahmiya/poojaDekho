import mongoose from "mongoose";

const bookingAddressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Recipient full name is required"],
      trim: true,
      maxlength: 100,
    },
    phoneNumber: {
      type: String,
      required: [true, "Recipient phone number is required"],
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
  },
  { _id: false }
);

const bookedPoojaSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },

    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      maxlength: 100,
    },

    mobile: {
      type: String,
      required: [true, "Mobile number is required"],
      trim: true,
      maxlength: 20,
    },

    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      index: true,
    },

    pooja: {
      type: mongoose.Schema.Types.ObjectId,
      required: [true, "Pooja selection is required"],
      ref: "PoojaDetails",
      index: true,
    },

    status: {
      type: String,
      enum: {
        values: ["pending", "processing", "completed", "cancelled"],
        message: "Invalid booking status",
      },
      default: "pending",
      index: true,
    },

    poojaDate: {
      type: Date,
      required: [true, "Pooja date is required"],
      index: true,
    },

    address: {
      type: bookingAddressSchema,
      required: [true, "Booking address is required"],
    },

    bookingID: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // Razorpay payment tracking
    amount: {
      type: Number,
      default: 0,
      min: 0,
    },
    currency: {
      type: String,
      default: "INR",
      trim: true,
      uppercase: true,
    },
    paymentStatus: {
      type: String,
      enum: {
        values: ["pending", "paid", "failed", "not_required"],
        message: "Invalid payment status",
      },
      default: "pending",
      index: true,
    },
    razorpayOrderId: {
      type: String,
      trim: true,
      default: null,
      index: true,
    },
    razorpayPaymentId: {
      type: String,
      trim: true,
      default: null,
    },
    razorpaySignature: {
      type: String,
      trim: true,
      default: null,
      select: false,
    },
    paidAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (_doc, ret) => {
        delete ret.__v;
        delete ret.razorpaySignature;
        return ret;
      },
    },
  }
);

bookedPoojaSchema.index({ createdAt: -1 });
bookedPoojaSchema.index({ status: 1, createdAt: -1 });
bookedPoojaSchema.index({ user: 1, createdAt: -1 });

const BookedPooja = mongoose.model("BookedPooja", bookedPoojaSchema);

export default BookedPooja;
