import { Request, Response } from "express"
import { loginSchema } from "../validation/auth"
import { signToken } from "../utils/jwt"
import { prisma } from "../connection/client"
import bcrypt from "bcrypt"

export async function login(req: Request, res: Response) {
    try {
        const { error } = loginSchema.validate(req.body)
        if (error) {
            res.status(400).json({ message: error.message })
            return
        }
        const { email, password } = req.body
        const user = await prisma.user.findUnique({ where: { email } })
        if (!user) throw new Error('User not found')

        const compare = bcrypt.compareSync(password, user.password)
        if (!compare) throw new Error('Wrong password')

        const token = signToken({ id: user.id, role: user.role })
        res.status(200).json({ message: 'Login successful', token })
    } catch (error: any) {
        res.status(500).json({ message: error.message })
    }
}