import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema(
  {
    tokenHash: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
    rememberMe: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const sanitizeUserDoc = (_doc, ret) => {
  delete ret.password;
  delete ret.otp;
  delete ret.refreshTokens;
  delete ret.__v;
  return ret;
};

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Full name must be at least 2 characters"],
      maxlength: [100, "Full name cannot exceed 100 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, "Email cannot exceed 254 characters"],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },

    userType: {
      type: String,
      enum: {
        values: ["user", "admin"],
        message: "User type must be either 'user' or 'admin'",
      },
      default: "user",
      index: true,
    },

    // Tracks how the account was created: public registration ("self") vs admin dashboard ("admin")
    createdBy: {
      type: String,
      enum: ["self", "admin"],
      default: "self",
      index: true,
    },

    // Audit reference when created from the admin dashboard
    createdByAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },

    // Legacy status field preserved for compatibility
    status: {
      type: Number,
      default: 0,
    },

    isVerified: {
      type: Boolean,
      default: false,
    },

    loginAttempt: {
      type: Number,
      default: 0,
      min: 0,
    },

    otp: {
      type: String,
      select: false,
    },

    otpExpiresAt: {
      type: Date,
      default: null,
    },

    otpResendCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    otpLastSentAt: {
      type: Date,
      default: null,
    },

    otpAttempts: {
      type: Number,
      default: 0,
      min: 0,
    },

    isOtpVerified: {
      type: Boolean,
      default: false,
    },

    refreshTokens: {
      type: [refreshTokenSchema],
      default: [],
      select: false,
    },
  },
  {
    timestamps: true,
    toJSON: { transform: sanitizeUserDoc },
    toObject: { transform: sanitizeUserDoc },
  }
);

userSchema.index({ createdAt: -1 });
userSchema.index({ fullName: 1, userType: 1 });

const User = mongoose.model("User", userSchema);

export default User;
