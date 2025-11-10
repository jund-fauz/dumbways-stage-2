import { Router } from "express"
import { handleGetProducts, handleCreateProduct } from "../controllers/product"
import { authenticate, isAdmin } from "../middlewares/auth"
import limiter from "../middlewares/rate-limiter"

const router = Router()

router.get("/", limiter, authenticate, handleGetProducts)
router.post("/", limiter, authenticate, isAdmin, handleCreateProduct)

export default router