import { Request, Response, NextFunction } from "express"
import { verifyToken } from "../utils/jwt"

export function authenticate(req: Request, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(" ")[1]
    if (!token) {
        res.status(401).json({ message: "Unauthorized" })
        return
    }

    try {
        const decoded = verifyToken(token) as unknown as { id: string; role: string; iat?: number; exp?: number }
        (req as any).user = decoded
        next()
    } catch (error) {
        res.status(401).json({ message: "Invalid token" })
        return
    }
}

export function isAdmin(req: Request, res: Response, next: NextFunction) {
    if ((req as any).user.role !== "admin") {
        res.status(403).json({ message: "Forbidden" })
        return
    }
    next()
}