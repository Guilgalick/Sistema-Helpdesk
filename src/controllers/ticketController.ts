import { Response } from "express"
import { PrismaClient, Status } from "@prisma/client"
import { AuthRequest } from "../middlewares/authMiddleware"

const prisma = new PrismaClient()

export async function listTickets(req: AuthRequest, res: Response) {

  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  const { status, page = "1", limit = "10" } = req.query

  const pageNumber = Number(page)
  const limitNumber = Number(limit)

  const skip = (pageNumber - 1) * limitNumber

  // ADMIN
  if (req.user.role === "ADMIN") {

    const tickets = await prisma.ticket.findMany({
      where: status ? { status: status as Status } : {},
      include: { createdBy: true },
      skip: skip,
      take: limitNumber,
      orderBy: {
        createdAt: "desc"
      }
    })

    const total = await prisma.ticket.count({
      where: status ? { status: status as Status } : {}
    })

    return res.json({
      data: tickets,
      page: pageNumber,
      totalPages: Math.ceil(total / limitNumber),
      total
    })
  }

  

  // USER
  const tickets = await prisma.ticket.findMany({
    where: {
      createdById: req.user.userId
    },
    skip: skip,
    take: limitNumber,
    orderBy: {
      createdAt: "desc"
    }
  })

  const total = await prisma.ticket.count({
    where: {
      createdById: req.user.userId
    }
  })

  return res.json({
    data: tickets,
    page: pageNumber,
    totalPages: Math.ceil(total / limitNumber),
    total
  })
}


export async function createTicket(req: AuthRequest, res: Response) {
  const { title, description } = req.body

  if (!req.user) {
    return res.status(401).json({ error: "Unauthorized" })
  }

  const ticket = await prisma.ticket.create({
    data: {
      title,
      description,
      createdById: req.user.userId
    }
  })


  // Criar histórico
  await prisma.ticketHistory.create({
    data: {
      action: "Ticket created",
      newStatus: Status.OPEN,
      ticketId: ticket.id,
      changedById: req.user.userId
    }
  })

  return res.status(201).json(ticket)
}

export async function updateTicketStatus(req: AuthRequest, res: Response) {
const id = req.params.id as string
const status = req.body.status as Status

  if (!req.user || req.user.role !== "ADMIN") {
    return res.status(403).json({ error: "Only admin can update status" })
  }

 const ticket = await prisma.ticket.update({
    where: { id },
    data: { status }
  })

  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" })
  }

  // Validação de fluxo
  const validTransitions = {
    OPEN: "IN_PROGRESS",
    IN_PROGRESS: "RESOLVED"
  }

  if (validTransitions[ticket.status as keyof typeof validTransitions] !== status) {
    return res.status(400).json({ error: "Invalid status transition" })
  }

  const updatedTicket = await prisma.ticket.update({
    where: { id },
    data: { status }
  })

  await prisma.ticketHistory.create({
    data: {
      action: "Status updated",
      previousStatus: ticket.status,
      newStatus: status,
      ticketId: id,
      changedById: req.user.userId
    }
  })

  return res.json(updatedTicket)
}

export async function deleteTicket(req: AuthRequest, res: Response) {

  const id = req.params.id as string

  try {

     await prisma.$transaction([

      prisma.comment.deleteMany({
        where: { ticketId: id }
      }),

      prisma.ticket.delete({
        where: { id }
      })

    ])


    return res.json({ message: "Ticket deleted" })

  } catch (error) {

    console.log(error)

    return res.status(500).json({
      error: "Error deleting ticket"
    })

  }

}

export async function getTicketById(req: AuthRequest, res: Response) {

  const id = req.params.id as string

  const ticket = await prisma.ticket.findUnique({
    where: { id },
    include: {
      comments: true
    }
  })

  if (!ticket) {
    return res.status(404).json({ error: "Ticket not found" })
  }

  return res.json(ticket)
}

export async function getTicketStats(req: AuthRequest, res: Response) {

  const open = await prisma.ticket.count({
    where: { status: "OPEN" }
  })

  const inProgress = await prisma.ticket.count({
    where: { status: "IN_PROGRESS" }
  })

  const resolved = await prisma.ticket.count({
    where: { status: "RESOLVED" }
  })

  return res.json({
    open,
    inProgress,
    resolved
  })
}