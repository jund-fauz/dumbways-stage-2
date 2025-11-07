import express from 'express'
import { createProduct, getProducts } from '../controllers/product'
import { authenticate, isSupplier } from '../middleware/auth'

const router = express.Router()

router.get('/suppliers/products', authenticate, isSupplier, getProducts)
router.post('/products/add', authenticate, isSupplier, createProduct)

export default router