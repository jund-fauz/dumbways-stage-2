import { Router } from "express"
import { handleRegister, handleLogin } from "../controllers/auth"
import { upload } from "../utils/multer"

const router = Router()

router.post("/register", upload.single('profile'), handleRegister)
router.post("/login", handleLogin)

export default router