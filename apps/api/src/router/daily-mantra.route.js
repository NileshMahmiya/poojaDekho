import express from "express";

import {
  createDailyMantra,
  fetchAllDailyMantras,
  fetchSingleDailyMantra,
  updateDailyMantra,
  deleteDailyMantra,
  fetchRandomDailyMantra,
} from "../controller/daily.mantra.controller.js";

const dailyMantraRouter = express.Router();

dailyMantraRouter.post("/create-mantra", createDailyMantra);

dailyMantraRouter.get("/get-all-mantras", fetchAllDailyMantras);

dailyMantraRouter.get("/get-mantra/:id", fetchSingleDailyMantra);

dailyMantraRouter.put("/update-mantra/:id", updateDailyMantra);

dailyMantraRouter.delete("/delete-mantra/:id", deleteDailyMantra);

dailyMantraRouter.get("/random-mantra", fetchRandomDailyMantra);

export default dailyMantraRouter;
