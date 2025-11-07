import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../utils/jwt'

export function authenticate(req: Request, res: Response, next: NextFunction) {
	const token = req.headers.authorization?.split(' ')[1]
	if (!token) {
		res.status(401).json({ message: 'Unauthorized' })
		return
	}
	try {
		const user = verifyToken(token)
		if (!user) {
			res.status(401).json({ message: 'Unauthorized' })
			return
		}
		(req as any).user = user
		next()
	} catch (error) {
		res.status(401).json({ message: 'Invalid token' })
		return
	}
}

export function isSupplier(req: Request, res: Response, next: NextFunction) {
    if ((req as any).user.role !== 'supplier') {
        res.status(403).json({ message: 'Forbidden' })
        return
    }
    next()
}