import { useEffect, useState } from "react"
import api from "../services/api"
import { Link } from "react-router-dom"

export default function Dashboard() {

  const [tickets, setTickets] = useState<any[]>([])

const open = tickets.filter(t => t.status === "OPEN").length
const progress = tickets.filter(t => t.status === "IN_PROGRESS").length
const resolved = tickets.filter(t => t.status === "RESOLVED").length


  async function loadTickets() {
    try {
      const response = await api.get("/tickets")
      console.log(response.data)
      setTickets(response.data.data || [])
    } catch (error) {
      console.log(error)
    }
  }

useEffect(() => {

  loadTickets()

}, [])

  return (
    <div className="p-8">
      <div className="grid grid-cols-3 gap-4 mb-8">

  <div className="bg-blue-100 p-4 rounded">
    <h2 className="font-bold">Open</h2>
    <p className="text-2xl">{open}</p>
  </div>

  <div className="bg-yellow-100 p-4 rounded">
    <h2 className="font-bold">In Progress</h2>
    <p className="text-2xl">{progress}</p>
  </div>

  <div className="bg-green-100 p-4 rounded">
    <h2 className="font-bold">Resolved</h2>
    <p className="text-2xl">{resolved}</p>
  </div>

</div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Dashboard de Chamados</h1>

        <Link
          to="/tickets/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
        >
          Novo Ticket
        </Link>
      </div>

      {tickets.length === 0 && (
        <p>Nenhum chamado encontrado</p>
      )}

      {tickets.map((ticket: any) => (
  <Link
    key={ticket.id}
    to={`/tickets/${ticket.id}`}
    className="border p-4 rounded mb-3 block"
  >
    <h2 className="font-bold">{ticket.title}</h2>
    <p>{ticket.description}</p>
    <p
className={`text-sm font-bold ${
  ticket.status === "OPEN"
    ? "text-blue-600"
    : ticket.status === "IN_PROGRESS"
    ? "text-yellow-600"
    : "text-green-600"
}`}
>
Status: {ticket.status.replace("_", " ")}
</p>
  </Link>
))}



    </div>
  )
}