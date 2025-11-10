import express from 'express'
import { createProduct, getProducts, uploadImage } from '../controllers/product'
import { authenticate, isSupplier } from '../middleware/auth'
import { limiter } from '../middleware/rate-limiter'
import { upload } from '../utils/multer'

const router = express.Router()

router.get('/suppliers/products', limiter, authenticate, isSupplier, getProducts)
router.post('/products/add', limiter, authenticate, isSupplier, createProduct)
router.post('/products/upload-image/:id', authenticate, isSupplier, upload.single('picture'), uploadImage)

export default router