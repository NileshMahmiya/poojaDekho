import mongoose from "mongoose";
import User from "../models/User.model.js";
import hashPassword from "../services/hash.password.js";
import sendMail from "../utils/send.main.js";
import accountCreatedEmail from "../services/createAccount.email.js";

export const createUser = async (req, res) => {
  try {
    const { fullName, email, password, userType } = req.body;

    if (!fullName || !email || !password || !userType) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, password and user type are required",
      });
    }

    if (!["user", "admin"].includes(userType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user type. Allowed values: user, admin",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingEmail = await User.findOne({ email: normalizedEmail });

    if (existingEmail) {
      return res.status(409).json({
        success: false,
        message: "User with the same email already exists",
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      userType,
    });

    try {
      await sendMail({
        to: user.email,
        subject: `Your PoojaDekho Account Has Been Created (${user.userType})`,
        html: accountCreatedEmail(user.fullName, user.email, user.userType),
      });
    } catch (mailError) {
      console.error("Account creation email failed:", mailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "User Created Successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (err) {
    console.error("CreateUser Error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong in create User API",
    });
  }
};

export const fetchAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const search = req.query.search?.trim() || "";
    const userType = req.query.userType?.trim() || "";

    if (page < 1) {
      return res.status(400).json({
        success: false,
        message: "Page must be greater than 0",
      });
    }

    if (limit < 1 || limit > 100) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 100",
      });
    }

    if (userType && !["user", "admin"].includes(userType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user type",
      });
    }

    const skip = (page - 1) * limit;
    const query = {};

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    if (userType) {
      query.userType = userType;
    }

    const totalUsers = await User.countDocuments(query);
    const totalPages = Math.ceil(totalUsers / limit);

    const users = await User.find(query)
      .select("-password -otp -refreshTokens")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return res.status(200).json({
      success: true,
      message:
        users.length === 0
          ? search
            ? "No Users Found For This Search"
            : "No Users Found"
          : "All Users Fetched Successfully",
      users,
      pagination: {
        currentPage: page,
        limit,
        totalUsers,
        totalPages,
      },
      search,
      userType,
    });
  } catch (err) {
    console.error("FetchAllUsers Error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching users",
    });
  }
};

export const fetchSingleUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    // Only owner or admin may view full user record
    if (req.user.userType !== "admin" && req.user._id !== id) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: insufficient permissions",
      });
    }

    const user = await User.findById(id).select("-password -otp -refreshTokens");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User Fetched Successfully",
      user,
    });
  } catch (err) {
    console.error("FetchSingleUser Error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while fetching user",
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const targetId = req.params.id || req.user._id;

    if (!mongoose.Types.ObjectId.isValid(targetId)) {
      return res.status(400).json({
        success: false,
        status: false,
        message: "Invalid user ID",
      });
    }

    const isAdmin = req.user.userType === "admin";
    const isSelf = req.user._id === targetId;

    if (!isAdmin && !isSelf) {
      return res.status(403).json({
        success: false,
        status: false,
        message: "Forbidden: you can only update your own profile",
      });
    }

    const { fullName, email, userType } = req.body;
    const user = await User.findById(targetId);

    if (!user) {
      return res.status(404).json({
        success: false,
        status: false,
        message: "User Not Found",
      });
    }

    if (fullName !== undefined) {
      if (!fullName.trim()) {
        return res.status(400).json({
          success: false,
          status: false,
          message: "Full name cannot be empty",
        });
      }
      user.fullName = fullName.trim();
    }

    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();
      if (!normalizedEmail) {
        return res.status(400).json({
          success: false,
          status: false,
          message: "Email cannot be empty",
        });
      }

      const existingEmail = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: targetId },
      });

      if (existingEmail) {
        return res.status(409).json({
          success: false,
          status: false,
          message: "Another user with this email already exists",
        });
      }

      user.email = normalizedEmail;
    }

    // Prevent privilege escalation: ONLY admins may modify userType
    if (userType !== undefined) {
      if (!isAdmin) {
        return res.status(403).json({
          success: false,
          status: false,
          message: "Forbidden: only administrators can change user roles",
        });
      }
      if (!["user", "admin"].includes(userType)) {
        return res.status(400).json({
          success: false,
          status: false,
          message: "Invalid user type. Allowed values: user, admin",
        });
      }
      user.userType = userType;
    }

    await user.save();

    return res.status(200).json({
      success: true,
      status: true,
      message: "Profile Updated Successfully",
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType,
      },
    });
  } catch (err) {
    console.error("UpdateUser Error:", err);
    return res.status(500).json({
      success: false,
      status: false,
      message: "Something went wrong while updating profile",
    });
  }
};

export const updateMe = async (req, res) => {
  // Strip userType and target strictly the authenticated user
  req.params.id = req.user._id;
  if (req.body && "userType" in req.body) {
    delete req.body.userType;
  }
  return updateUser(req, res);
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User Not Found",
      });
    }

    await User.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
    });
  } catch (err) {
    console.error("DeleteUser Error:", err);
    return res.status(500).json({
      success: false,
      message: "Something went wrong while deleting user",
    });
  }
};
