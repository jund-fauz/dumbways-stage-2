import { Request, Response } from "express"
import { loginSchema, registerSchema } from "../validation/auth"
import { loginUser, registerUser } from "../services/auth"

export async function handleRegister(req: Request, res: Response) {
    try {
        const { error } = registerSchema.validate(req.body)
        if (error) {
            res.status(400).json({ message: error.message })
            return
        }

        if (!req.file) {
            res.status(400).json({ message: "No file uploaded" })
            return
        }
        
        const { email, password } = req.body
        const profile = req.file?.filename

        const user = await registerUser(email, password, profile)
        res.status(201).json({ message: "User registered", user })
    } catch (error: any) {
        res.status(400).json({ message: error.message })
    }
}

export async function handleLogin(req: Request, res: Response) {
    try {
        const { error } = loginSchema.validate(req.body)
        if (error) {
            res.status(400).json({ message: error.message })
            return
        }

        const { email, password } = req.body
        const result = await loginUser(email, password)
        res.status(200).json({ message: "Login success", ...result })
    } catch (error: any) {
        res.status(401).json({ message: error.message })
    }
}