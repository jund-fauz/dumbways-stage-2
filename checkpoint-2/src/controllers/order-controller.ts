import { Request, Response } from 'express'
import { orders } from '../models/order-model'
import { products } from '../models/product-model'

export const getOrders = (req: Request, res: Response) => {
	const orderWithProducts = orders.map((order) => ({
		...order,
		products: order.productIds.map((id) =>
			products.find((product) => product.id === id)
		),
	}))
	res.json(orderWithProducts)
}

export const createOrder = (req: Request, res: Response) => {
	let { product } = req.body
	product = product.split(',').map((id: string) => parseInt(id))
	const amount = product
		.map((id: number) => {
			const prod = products.find((p) => p.id === id)
			return prod ? prod.price : 0
		})
		.reduce((acc: number, curr: number) => acc + curr, 0)

	let newOrder = {
		id: orders.length + 1,
		productIds: product,
		totalAmount: amount,
	}
	orders.push(newOrder)
	res.status(201).json(newOrder)
}

export const changeOrder = (req: Request, res: Response) => {
	const { id } = req.params
	let { product } = req.body
	product = product.split(',').map((id: string) => parseInt(id))
	let order = orders.find((o) => o.id === parseInt(id))
	if (order) {
		order.productIds = product
		order.totalAmount = product
			.map((id: number) => {
				const prod = products.find((p) => p.id === id)
				return prod ? prod.price : 0
			})
			.reduce((acc: number, curr: number) => acc + curr, 0)
		res.json(order)
	} else {
		res.status(404).json({ message: 'Order not found' })
	}
}

export const deleteOrder = (req: Request, res: Response) => {
	const { id } = req.params
	const index = orders.findIndex((o) => o.id === parseInt(id))
	if (index !== -1) {
		orders.splice(index, 1)
		res.status(200).send()
	} else {
		res.status(404).json({ message: 'Order not found' })
	}
}
