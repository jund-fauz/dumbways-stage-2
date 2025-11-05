import express from 'express'
import { getOrderGroupByUserId } from '../controllers/order'

const router = express.Router()

router.get('/orders/summary', getOrderGroupByUserId)

export default router