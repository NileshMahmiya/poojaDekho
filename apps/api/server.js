import dotenv from "dotenv";
dotenv.config();

import { app } from "./src/app.js";
import connectDb from "./src/db/db.js";

const port = process.env.PORT || 8000;

const startServer = async () => {
  try {
    await connectDb();
    app.listen(port, "0.0.0.0", () => {
      console.log(`PoojaDekho API server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
