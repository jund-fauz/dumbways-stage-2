import { Router } from 'express'
import {
	getProducts,
	createProduct,
	changeProduct,
	deleteProduct,
} from '../controllers/product-controller'

const router = Router()

router.get('/products', getProducts)
router.post('/product', createProduct)
router.put('/product/:id', changeProduct)
router.delete('/product/:id', deleteProduct)

export default router
