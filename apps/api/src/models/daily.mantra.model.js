import mongoose from "mongoose";

const dailyMantraSchema = new mongoose.Schema(
  {
    mantra: {
      type: String,
      required: [true, "Mantra text is required"],
      trim: true,
      minlength: [3, "Mantra must be at least 3 characters"],
      maxlength: [1000, "Mantra cannot exceed 1000 characters"],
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

dailyMantraSchema.index({ createdAt: -1 });

const DailyMantra = mongoose.model("DailyMantra", dailyMantraSchema);

export default DailyMantra;
