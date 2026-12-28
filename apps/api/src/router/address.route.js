import express from "express";

import {
  addAddress,
  getAllAddresses,
  getSingleAddress,
  updateAddress,
  deleteAddress,
} from "../controller/userAddress.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const Addressrouter = express.Router();

Addressrouter.post("/add-address", authMiddleware, addAddress);

Addressrouter.get("/get-all-address", authMiddleware, getAllAddresses);

Addressrouter.get("/get-single-address/:id",authMiddleware, getSingleAddress);

Addressrouter.put("/update-address/:addressId", authMiddleware,updateAddress);

Addressrouter.delete("/delete-address/:addressId",authMiddleware, deleteAddress);

export default Addressrouter;
