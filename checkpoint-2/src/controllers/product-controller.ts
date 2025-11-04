import { Request, Response } from 'express'
import { products } from '../models/product-model'

export const getProducts = (req: Request, res: Response) => {
	res.json(products)
}

export const createProduct = (req: Request, res: Response) => {
	const { name, price } = req.body
	const newProduct = { id: products.length + 1, name, price }
	products.push(newProduct)
	res.status(201).json(newProduct)
}

export const changeProduct = (req: Request, res: Response) => {
	const productId = parseInt(req.params.id)
	const updatedProduct = req.body
	const index = products.findIndex((p) => p.id === productId)
	if (index !== -1) {
		products[index] = { ...products[index], ...updatedProduct }
		res.json(products[index])
	} else {
		res.status(404).json({ message: 'Product not found' })
	}
}

export const deleteProduct = (req: Request, res: Response) => {
	const productId = parseInt(req.params.id)
	const index = products.findIndex((p) => p.id === productId)
	if (index !== -1) {
		products.splice(index, 1)
		res.status(200).send()
	} else {
		res.status(404).json({ message: 'Product not found' })
	}
}
