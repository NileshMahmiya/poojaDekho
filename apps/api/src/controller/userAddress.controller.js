import UserAddress from "../models/user.address.model.js";


export const addAddress = async (req, res) => {
  try {
    const userId = req.user._id;

    const {
      fullName,
      phoneNumber,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      country,
      addressType,
      isDefault,
    } = req.body;

    const addressCount = await UserAddress.countDocuments({ user: userId });

    
    const makeDefault = addressCount === 0 || isDefault === true;


    if (makeDefault) {
      await UserAddress.updateMany(
        { user: userId },
        { $set: { isDefault: false } }
      );
    }

    const newAddress = await UserAddress.create({
      user: userId,
      fullName,
      phoneNumber,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      country,
      addressType: (addressType || "home").toLowerCase(),
      isDefault: makeDefault,
    });

    return res.status(201).json({
      success: true,
      message: "Address added successfully",
      address: newAddress,
    });
  } catch (error) {
    console.error("Add Address Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to add address",
      error: error.message,
    });
  }
};


export const getAllAddresses = async (req, res) => {
  try {
    const userId = req.user._id;

    const addresses = await UserAddress.find({ user: userId }).sort({
      isDefault: -1,
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      addresses: addresses || [],
    });
  } catch (error) {
    console.error("Get Addresses Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch addresses",
      error: error.message,
    });
  }
};


export const getSingleAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const addressId = req.params.addressId || req.params.id;

    const address = await UserAddress.findOne({
      _id: addressId,
      user: userId,
    });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    return res.status(200).json({
      success: true,
      address,
    });
  } catch (error) {
    console.error("Get Single Address Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch address",
      error: error.message,
    });
  }
};


export const updateAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const addressId = req.params.addressId || req.params.id;

    const address = await UserAddress.findOne({
      _id: addressId,
      user: userId,
    });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    const {
      fullName,
      phoneNumber,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      country,
      addressType,
      isDefault,
    } = req.body;

    if (fullName !== undefined) address.fullName = fullName;
    if (phoneNumber !== undefined) address.phoneNumber = phoneNumber;
    if (addressLine1 !== undefined) address.addressLine1 = addressLine1;
    if (addressLine2 !== undefined) address.addressLine2 = addressLine2;
    if (city !== undefined) address.city = city;
    if (state !== undefined) address.state = state;
    if (pincode !== undefined) address.pincode = pincode;
    if (country !== undefined) address.country = country;
    if (addressType !== undefined)
      address.addressType = addressType.toLowerCase();

    if (isDefault === true) {
      await UserAddress.updateMany(
        { user: userId },
        { $set: { isDefault: false } }
      );
      address.isDefault = true;
    }

    await address.save();

    return res.status(200).json({
      success: true,
      message: "Address updated successfully",
      address,
    });
  } catch (error) {
    console.error("Update Address Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update address",
      error: error.message,
    });
  }
};


export const deleteAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const addressId = req.params.addressId || req.params.id;

    const address = await UserAddress.findOne({
      _id: addressId,
      user: userId,
    });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    const wasDefault = address.isDefault;
    await UserAddress.deleteOne({ _id: addressId, user: userId });

    if (wasDefault) {
      const remainingAddress = await UserAddress.findOne({ user: userId });
      if (remainingAddress) {
        remainingAddress.isDefault = true;
        await remainingAddress.save();
      }
    }

    return res.status(200).json({
      success: true,
      message: "Address deleted successfully",
    });
  } catch (error) {
    console.error("Delete Address Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete address",
      error: error.message,
    });
  }
};


export const setDefaultAddress = async (req, res) => {
  try {
    const userId = req.user._id;
    const addressId = req.params.addressId || req.params.id;

    const address = await UserAddress.findOne({
      _id: addressId,
      user: userId,
    });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }


    await UserAddress.updateMany(
      { user: userId },
      { $set: { isDefault: false } }
    );

   
    address.isDefault = true;
    await address.save();

    return res.status(200).json({
      success: true,
      message: "Default address updated successfully",
      address,
    });
  } catch (error) {
    console.error("Set Default Address Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to set default address",
      error: error.message,
    });
  }
};