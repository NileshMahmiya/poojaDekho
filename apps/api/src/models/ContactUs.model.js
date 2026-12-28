
import mongoose from "mongoose";

const contactUsSchema = new mongoose.Schema(
  {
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
      required: true,
      trim: true,
      lowercase: true,
    },

    queryType:{
      type:String,
      required:true,
    
    },

    status: {
      type: String,
      enum: ["pending", "contacted", "completed"],
      default: "pending",
    },

    message:{
      type:String,
      
    
    },
  },
  {
    timestamps: true,
  }
);

const ContactUs = mongoose.model(
  "ContactUs",
  contactUsSchema
);

export default ContactUs;

