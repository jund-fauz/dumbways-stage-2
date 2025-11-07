import { Request, Response } from "express"

export async function handleGetProducts(req: Request, res: Response) {
    res.status(200).json({ message: "Products" })
}

export async function handleCreateProduct(req: Request, res: Response) {
    res.status(201).json({ message: "Product created" })
}