import { Request, Response } from 'express'
import { prisma } from '../connection/client'
import { productSchema } from '../validation/auth'

export const getProducts = async (req: Request, res: Response) => {
	try {
		const products = await prisma.product.findMany()
		res
			.status(200)
			.json({ message: 'Products fetched successfully', data: products })
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch datas' })
	}
}

export const createProduct = async (req: Request, res: Response) => {
	try {
		const { error } = productSchema.validate(req.body)
		if (error) {
			res.status(400).json({ message: error.message })
			return
		}
		const { name, price } = req.body
		const product = await prisma.product.create({
			data: {
				name,
				price: parseFloat(price),
			},
		})
		res.status(201).json({ message: 'Product created successfully', data: product })
	} catch (error) {
		res.status(500).json({ error: 'Failed to create product' })
	}
}