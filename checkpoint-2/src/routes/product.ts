import express from 'express'
import { createProduct, deleteProduct, getProduct, getProducts, updateProduct, updateStock } from '../controllers/product'

const router = express.Router()

router.get('/products', getProducts)
router.get('/product/:id', getProduct)
router.post('/product', createProduct)
router.put('/product/:id', updateProduct)
router.delete('/product/:id', deleteProduct)
router.post('/suppliers/stock', updateStock)

export default router