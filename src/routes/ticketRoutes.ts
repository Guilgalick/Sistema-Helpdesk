import { Router } from "express"
import { createTicket, listTickets, updateTicketStatus, deleteTicket, getTicketById, getTicketStats } from "../controllers/ticketController"
import { addComment } from "../controllers/commentController"
import { isAuthenticated } from "../middlewares/authMiddleware"

const router = Router()

router.post("/", isAuthenticated, createTicket)
router.get("/", isAuthenticated, listTickets)
router.patch("/:id/status", isAuthenticated, updateTicketStatus)
router.post("/:id/comments", isAuthenticated, addComment)
router.delete("/:id", isAuthenticated, deleteTicket)
router.get("/:id", isAuthenticated, getTicketById)
router.get("/stats", isAuthenticated, getTicketStats)


export default router