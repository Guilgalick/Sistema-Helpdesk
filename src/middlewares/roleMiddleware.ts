import { Response, NextFunction } from "express"
import { AuthRequest } from "./authMiddleware"

export function authorizeRoles(...allowedRoles: ("USER" | "ADMIN")[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: "Access denied" })
    }

    next()
  }
}