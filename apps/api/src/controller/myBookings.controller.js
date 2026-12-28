import BookedPooja from "../models/booked.pooja.model.js";

export const myBookings = async (req, res) => {
  try {
    const userId = req.user?._id;
    const userEmail = req.user?.email;

    if (!userId) {
      return res.status(401).json({
        status: false,
        success: false,
        message: "Authentication required",
      });
    }

    const query = userEmail
      ? { $or: [{ user: userId }, { email: userEmail }] }
      : { user: userId };

    const bookings = await BookedPooja.find(query)
      .populate("pooja")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      status: true,
      success: true,
      message: "All bookings by this user fetched",
      bookings,
    });
  } catch (err) {
    console.error("MyBookings Error:", err);
    return res.status(500).json({
      status: false,
      success: false,
      message: "Something went wrong in my bookings API",
    });
  }
};
