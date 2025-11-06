import { Request, Response } from 'express'
import { prisma } from '../connection/client'

export const getProduct = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id)
		const product = await prisma.product.findUnique({
			where: { id },
		})
		if (!product) {
			return res.status(404).json({ error: 'Product not found' })
		}
		res.status(200).json(product)
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch product' })
	}
}

export const getProducts = async (req: Request, res: Response) => {
	const { sortBy, order, minPrice, maxPrice, limit, offset } = req.query
	const filters: any = {}
	if (minPrice) filters.price = { gte: parseFloat(minPrice as string) }
	if (maxPrice)
		filters.price = {
			...(filters.price || {}),
			lte: parseFloat(maxPrice as string),
		}
	try {
		const products = await prisma.product.findMany({
			where: filters,
			orderBy: {
				[sortBy as string]: order as 'asc' | 'desc',
			},
			take: Number(limit),
			skip: Number(offset),
		})
		const total = await prisma.product.count({ where: filters })
		res
			.status(200)
			.json({ message: 'Products fetched successfully', data: products, total })
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch datas' })
	}
}

export const createProduct = async (req: Request, res: Response) => {
	try {
		const { name, price, stock } = req.body
		const product = await prisma.product.create({
			data: {
				name,
				price: parseFloat(price),
				stock: parseInt(stock),
			},
		})
		res.status(201).json(product)
	} catch (error) {
		res.status(500).json({ error: 'Failed to create product' })
	}
}

export const updateProduct = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id)
		const { name, price, stock } = req.body
		const product = await prisma.product.update({
			where: { id },
			data: {
				name,
				price: parseFloat(price),
				stock: parseInt(stock),
			},
		})
		if (!product) {
			return res.status(404).json({ error: 'Product not found' })
		}
		res.status(200).json(product)
	} catch (error) {
		res.status(500).json({ error: 'Failed to update product' })
	}
}

export const deleteProduct = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id)
		const product = await prisma.product.delete({
			where: { id },
		})
		if (!product) {
			return res.status(404).json({ error: 'Product not found' })
		}
		res.status(200).json(product)
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete product' })
	}
}

export const updateStock = async (req: Request, res: Response, next: any) => {
	const { supplierIds, productIds, quantities } = req.body
	try {
		if (
			!supplierIds ||
			!productIds ||
			!quantities ||
			!Array.isArray(supplierIds) ||
			!Array.isArray(productIds) ||
			!Array.isArray(quantities) ||
			supplierIds.length !== productIds.length ||
			supplierIds.length !== quantities.length
		) {
			throw { status: 400, message: 'Data tidak valid.' }
		}
		await prisma.$transaction(async (tx) => {
			for (let i = 0; i < supplierIds.length; i++) {
				const supplierId = supplierIds[i]
				const productId = productIds[i]
				const quantity = quantities[i]

				const supplier = await prisma.supplier.findUnique({
					where: { id: supplierId },
				})

				const product = await prisma.product.findUnique({
					where: { id: productId },
				})

				if (!supplier) {
					throw { status: 404, message: 'Supplier tidak ditemukan.' }
				}

				if (!product) {
					throw { status: 404, message: 'Produk tidak ditemukan.' }
				}

				if (quantity <= 0) {
					throw { status: 400, message: 'Jumlah stok harus lebih dari 0.' }
				}

				if (supplier.stock < quantity) {
					throw {
						status: 400,
						message: 'Supplier tidak memiliki stok yang cukup.',
					}
				}

				await tx.supplier.update({
					where: { id: supplierId },
					data: {
						stock: {
							decrement: quantity,
						},
					},
				})

				await tx.product.update({
					where: { id: productId },
					data: {
						stock: {
							increment: quantity,
						},
					},
				})
			}
        })
        res.status(200).json({ message: 'Stok produk berhasil diperbarui.' })
	} catch (error) {
		next(error)
	}
}
