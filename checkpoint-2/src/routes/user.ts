import { Router } from "express"
import {
    changeUser,
    createUser,
    deleteUser,
    getUsers,
} from "../controllers/user"

const router = Router()

router.get("/users", getUsers)
router.post("/user", createUser)
router.delete("/user/:id", deleteUser)
router.put("/user/:id", changeUser)

export default router