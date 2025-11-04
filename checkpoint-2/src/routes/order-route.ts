import { Router } from 'express'
import {
	getOrders,
	changeOrder,
	createOrder,
	deleteOrder,
} from '../controllers/order-controller'

const router = Router()

router.get('/orders', getOrders)
router.post('/order', createOrder)
router.put('/order/:id', changeOrder)
router.delete('/order/:id', deleteOrder)

export default router
