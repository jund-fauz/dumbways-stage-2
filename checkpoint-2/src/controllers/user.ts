import { Request, Response } from "express"
import { prisma } from "../connection/client"

export const getUsers = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany()
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

export const createUser = async (req: Request, res: Response) => {
    try {
        const { name } = req.body
        const user = await prisma.user.create({
            data: {
                name
            }
        })
        res.status(201).json(user)
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id)
        await prisma.user.delete({
            where: { id }
        })
        res.status(204).send()
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}

export const changeUser = async (req: Request, res: Response) => {
    try {
        const id = parseInt(req.params.id)
        const { name } = req.body
        const user = await prisma.user.update({
            where: { id },
            data: {
                name
            }
        })
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
}