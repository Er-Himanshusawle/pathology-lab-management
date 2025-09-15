import jwt from "jsonwebtoken"
import User from "../models/User.js"

// Verify JWT token
export const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"]
    const token = authHeader && authHeader.split(" ")[1] // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: "Access token required" })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key")
    const user = await User.findById(decoded.userId).select("-password")

    if (!user || !user.isActive) {
      return res.status(401).json({ message: "Invalid token or user not found" })
    }

    req.user = user
    next()
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" })
    }
    return res.status(403).json({ message: "Invalid token" })
  }
}

// Check user role
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Required roles: ${roles.join(", ")}`,
      })
    }

    next()
  }
}

// Check if user owns the resource or is admin/staff
export const authorizeOwnerOrStaff = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Authentication required" })
  }

  const isOwner = req.params.id === req.user._id.toString()
  const isStaffOrAdmin = ["staff", "admin"].includes(req.user.role)

  if (!isOwner && !isStaffOrAdmin) {
    return res.status(403).json({ message: "Access denied" })
  }

  next()
}
