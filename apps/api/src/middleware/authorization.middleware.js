export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        status: false,
        message: "Authentication required",
      });
    }

    if (!allowedRoles.includes(req.user.userType)) {
      return res.status(403).json({
        success: false,
        status: false,
        message: "Forbidden: insufficient permissions",
      });
    }

    next();
  };
};

const authorization = authorize("admin");

export default authorization;
