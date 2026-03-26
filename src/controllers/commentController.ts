import { Response } from "express"
import { PrismaClient } from "@prisma/client"
import { AuthRequest } from "../middlewares/authMiddleware"

const prisma = new PrismaClient()

export async function addComment(req: AuthRequest, res: Response) {

  const { ticketId, content } = req.body

  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  try {

    const ticket = await prisma.ticket.findUnique({
      where: { id: ticketId }
    })

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" })
    }

    // USER só comenta no próprio ticket
    if (
      req.user.role === "USER" &&
      ticket.createdById !== req.user.userId
    ) {
      return res.status(403).json({ error: "Cannot comment on this ticket" })
    }

    const comment = await prisma.comment.create({
      data: {
        content: content,
        ticketId: ticketId,
        authorId: req.user.userId
      }
    })

    return res.status(201).json(comment)

  } catch (error) {

    console.error(error)

    return res.status(500).json({
      error: "Erro ao criar comentário"
    })

  }

}

export async function getTicketById(req: AuthRequest, res: Response) {
  const id = req.params.id as string;

  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const ticket = await prisma.ticket.findUnique({
      where: { id },
      include: {
      comments: true, // Faltava essa vírgula!
      createdBy: {
        select: { id: true, name: true, email: true }
      },
      history: {
        include: { 
          changedBy: { select: { name: true } } 
        },
        orderBy: { createdAt: 'desc' }
      }
    }
  });

    if (!ticket) {
      return res.status(404).json({ error: "Ticket not found" });
    }

    // Segurança: Usuário comum só vê o próprio ticket. ADMIN vê tudo.
    if (req.user.role !== "ADMIN" && ticket.createdById !== req.user.userId) {
      return res.status(403).json({ error: "Access denied" });
    }

    return res.json(ticket);
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" });
  }
}

export async function deleteTicket(req: AuthRequest, res: Response) {

  const id = req.params.id as string;

  const ticket = await prisma.ticket.findUnique({
    where: { id }
  })

  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" })
  }

  if (
    req.user?.role === "USER" &&
    ticket.createdById !== req.user.userId
  ) {
    return res.status(403).json({ error: "Not allowed" })
  }

  await prisma.ticket.delete({
    where: { id }
  })

  return res.json({ message: "Ticket deleted" })
}