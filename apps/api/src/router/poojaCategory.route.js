import express from "express";

import {
  createPoojaCategory,
  fetchAllPoojaCategory,
  fetchSinglePoojaCategory,
  updatePoojaCategory,
  deletePoojaCategory,
} from "../controller/poojaCategory.controller.js";

const PoojaCategoryRouter = express.Router();

PoojaCategoryRouter.post("/create-pooja-category", createPoojaCategory);

PoojaCategoryRouter.get("/getAll-pooja-category", fetchAllPoojaCategory);


PoojaCategoryRouter.get("/get-pooja-category/:id", fetchSinglePoojaCategory);


PoojaCategoryRouter.put("/update-pooja-category/:id", updatePoojaCategory);


PoojaCategoryRouter.delete("/delete-pooja-category/:id", deletePoojaCategory);

export default PoojaCategoryRouter;
