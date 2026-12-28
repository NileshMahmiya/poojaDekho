import mongoose from "mongoose";

const contactUsSchema = new mongoose.Schema(
  {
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
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: 254,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address"],
    },

    queryType: {
      type: String,
      required: [true, "Query type is required"],
      trim: true,
      maxlength: 80,
    },

    status: {
      type: String,
      enum: {
        values: ["pending", "contacted", "completed"],
        message: "Invalid inquiry status",
      },
      default: "pending",
      index: true,
    },

    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      maxlength: 2000,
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

contactUsSchema.index({ createdAt: -1 });
contactUsSchema.index({ status: 1, createdAt: -1 });

const ContactUs = mongoose.model("ContactUs", contactUsSchema);

export default ContactUs;
