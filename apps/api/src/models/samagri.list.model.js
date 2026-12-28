import mongoose from "mongoose";

const samagriListSchema = new mongoose.Schema(
  {
    samagriListTitle: {
      type: String,
      required: true,
      trim: true,
    },

    samagriListDescription: {
      type: String,
      required: true,
      trim: true,
    },

    headers: [
      {
        headerTitle: {
          type: String,
          required: true,
          trim: true,
        },

        samagriItems: [
          {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "SamagriItem",
          },
        ],
      },
    ],
  },
  {
    timestamps: true,
  }
);

const SamagriList = mongoose.model(
  "SamagriList",
  samagriListSchema
);

export default SamagriList;