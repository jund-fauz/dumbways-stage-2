import { Request, Response } from "express"
import { prisma } from "../connection/client"

export const getOrderGroupByUserId = async (req: Request, res: Response) => {
    const { limit, offset } = req.query
    try {
        const orders = await prisma.order.groupBy({
            by: ['userId'],
            _sum: {
                quantity: true,
            },
            orderBy: {
                userId: 'asc',
            },
            take: Number(limit as string),
            skip: Number(offset as string),
        })
        res.status(200).json({ message: 'Orders grouped by userId fetched successfully', data: orders })
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch orders' })
    }
}