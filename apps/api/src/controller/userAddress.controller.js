import UserAddress from "../models/user.address.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import {
  cleanString,
  isValidObjectId,
  sendError,
  sendSuccess,
} from "../utils/apiResponse.js";

const ALLOWED_TYPES = ["home", "work", "other"];

export const addAddress = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const fullName = cleanString(req.body?.fullName);
  const phoneNumber = cleanString(req.body?.phoneNumber);
  const addressLine1 = cleanString(req.body?.addressLine1);
  const addressLine2 = cleanString(req.body?.addressLine2);
  const city = cleanString(req.body?.city);
  const state = cleanString(req.body?.state);
  const pincode = cleanString(req.body?.pincode);
  const country = cleanString(req.body?.country) || "India";
  const addressType = (cleanString(req.body?.addressType) || "home").toLowerCase();
  const isDefault = Boolean(req.body?.isDefault);

  if (!fullName || !phoneNumber || !addressLine1 || !city || !state || !pincode) {
    return sendError(
      res,
      400,
      "Full name, phone number, address line 1, city, state, and pincode are required"
    );
  }

  if (!ALLOWED_TYPES.includes(addressType)) {
    return sendError(res, 400, "Address type must be home, work, or other");
  }

  const addressCount = await UserAddress.countDocuments({ user: userId });
  const makeDefault = addressCount === 0 || isDefault;

  if (makeDefault) {
    await UserAddress.updateMany({ user: userId }, { $set: { isDefault: false } });
  }

  const newAddress = await UserAddress.create({
    user: userId,
    fullName,
    phoneNumber,
    addressLine1,
    addressLine2: addressLine2 || undefined,
    city,
    state,
    pincode,
    country,
    addressType,
    isDefault: makeDefault,
  });

  return sendSuccess(res, 201, "Address added successfully", {
    address: newAddress,
  });
});

export const getAllAddresses = asyncHandler(async (req, res) => {
  const addresses = await UserAddress.find({ user: req.user._id }).sort({
    isDefault: -1,
    createdAt: -1,
  });

  return sendSuccess(res, 200, "Addresses fetched successfully", {
    addresses,
  });
});

export const getSingleAddress = asyncHandler(async (req, res) => {
  const addressId = req.params.addressId || req.params.id;
  if (!isValidObjectId(addressId)) {
    return sendError(res, 400, "Invalid address ID");
  }

  const address = await UserAddress.findOne({
    _id: addressId,
    user: req.user._id,
  });
  if (!address) {
    return sendError(res, 404, "Address not found");
  }

  return sendSuccess(res, 200, "Address fetched successfully", { address });
});

export const updateAddress = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const addressId = req.params.addressId || req.params.id;
  if (!isValidObjectId(addressId)) {
    return sendError(res, 400, "Invalid address ID");
  }

  const address = await UserAddress.findOne({ _id: addressId, user: userId });
  if (!address) {
    return sendError(res, 404, "Address not found");
  }

  const fields = [
    "fullName",
    "phoneNumber",
    "addressLine1",
    "addressLine2",
    "city",
    "state",
    "pincode",
    "country",
  ];
  for (const field of fields) {
    if (req.body?.[field] !== undefined) {
      address[field] = cleanString(req.body[field]);
    }
  }

  if (req.body?.addressType !== undefined) {
    const type = cleanString(req.body.addressType).toLowerCase();
    if (!ALLOWED_TYPES.includes(type)) {
      return sendError(res, 400, "Address type must be home, work, or other");
    }
    address.addressType = type;
  }

  if (req.body?.isDefault === true) {
    await UserAddress.updateMany({ user: userId }, { $set: { isDefault: false } });
    address.isDefault = true;
  }

  await address.save();

  return sendSuccess(res, 200, "Address updated successfully", { address });
});

export const deleteAddress = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const addressId = req.params.addressId || req.params.id;
  if (!isValidObjectId(addressId)) {
    return sendError(res, 400, "Invalid address ID");
  }

  const address = await UserAddress.findOne({ _id: addressId, user: userId });
  if (!address) {
    return sendError(res, 404, "Address not found");
  }

  const wasDefault = address.isDefault;
  await UserAddress.deleteOne({ _id: addressId, user: userId });

  if (wasDefault) {
    const remaining = await UserAddress.findOne({ user: userId }).sort({
      createdAt: -1,
    });
    if (remaining) {
      remaining.isDefault = true;
      await remaining.save();
    }
  }

  return sendSuccess(res, 200, "Address deleted successfully");
});

export const setDefaultAddress = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const addressId = req.params.addressId || req.params.id;
  if (!isValidObjectId(addressId)) {
    return sendError(res, 400, "Invalid address ID");
  }

  const address = await UserAddress.findOne({ _id: addressId, user: userId });
  if (!address) {
    return sendError(res, 404, "Address not found");
  }

  await UserAddress.updateMany({ user: userId }, { $set: { isDefault: false } });
  address.isDefault = true;
  await address.save();

  return sendSuccess(res, 200, "Default address updated successfully", {
    address,
  });
});
