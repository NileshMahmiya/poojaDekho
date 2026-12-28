import express from "express";
import {
  createDailyMantra,
  deleteDailyMantra,
  fetchAllDailyMantras,
  fetchRandomDailyMantra,
  fetchSingleDailyMantra,
  updateDailyMantra,
} from "../controller/daily.mantra.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import authorization from "../middleware/authorization.middleware.js";

const dailyMantraRouter = express.Router();

dailyMantraRouter.post(
  "/create-mantra",
  authMiddleware,
  authorization,
  createDailyMantra
);
dailyMantraRouter.get("/get-all-mantras", fetchAllDailyMantras);
dailyMantraRouter.get("/get-mantra/:id", fetchSingleDailyMantra);
dailyMantraRouter.put(
  "/update-mantra/:id",
  authMiddleware,
  authorization,
  updateDailyMantra
);
dailyMantraRouter.delete(
  "/delete-mantra/:id",
  authMiddleware,
  authorization,
  deleteDailyMantra
);
dailyMantraRouter.get("/random-mantra", fetchRandomDailyMantra);

export default dailyMantraRouter;
