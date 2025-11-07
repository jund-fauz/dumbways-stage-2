import { Router } from "express"
import { handleGetProducts, handleCreateProduct } from "../controllers/product"
import { authenticate, isAdmin } from "../middlewares/auth"

const router = Router()

router.get("/", authenticate, handleGetProducts)
router.post("/", authenticate, isAdmin, handleCreateProduct)

export default router