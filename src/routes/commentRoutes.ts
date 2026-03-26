import { Router } from "express"
import { addComment } from "../controllers/commentController"
import { isAuthenticated } from "../middlewares/authMiddleware"

const router = Router()

router.post("/", isAuthenticated, addComment)

export default router