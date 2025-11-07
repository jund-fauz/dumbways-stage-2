import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET as string

export interface UserPayload {
	id: number
	role: string
}

export const signToken = (payload: UserPayload) => {
	return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' })
}

export const verifyToken = (token: string) => {
	return jwt.verify(token, JWT_SECRET) as UserPayload
}
