import UserModel from "../models/UserModel.js";

export const protect = async (req, res, next) => {
  try {
    const { userId } = req.auth || {};

    // Check authentication
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Not Authenticated",
      });
    }

    // Find user in MongoDB
    const user = await UserModel.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Authentication Error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
