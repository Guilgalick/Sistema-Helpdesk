import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../services/api"

export default function TicketDetail() {

  const { id } = useParams()

  const [ticket, setTicket] = useState<any>(null)
  const [comment, setComment] = useState("")

  async function deleteTicket() {

    try {

    await api.delete(`/tickets/${id}`)
    window.location.href = "/dashboard"
  } catch (error) {
    console.error(error)
    alert("Erro ao deletar ticket")
  }

}

  async function loadTicket() {
    const response = await api.get(`/tickets/${id}`)
    console.log(response.data)
    setTicket(response.data)
  }

  async function sendComment() {

    await api.post(`/tickets/${id}/comments`, {
      ticketId: id,
      content: comment
    })

    setComment("")
    loadTicket()
  }

  useEffect(() => {
    loadTicket()
  }, [])

async function updateStatus(status: string) {
  try {

    await api.patch(`/tickets/${id}/status`, {
      status
    })

    loadTicket()

  } catch (error) {
    console.log(error)
  }
}

  if (!ticket) {
    return <div className="p-8">Carregando...</div>
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold">{ticket.title}</h1>
      <p className="mt-2">{ticket.description}</p>

      <h2 className="text-lg font-bold mt-6">Comentários</h2>

      {ticket.comments?.map((comment:any) => (
        <div key={comment.id} className="border p-3 mt-2 rounded">

          <p className="text-sm text-gray-500">
            {comment.authorId}
          </p>

          <p>{comment.content}</p>

        </div>
      ))}

      <textarea
        className="border w-full p-2 mt-4"
        placeholder="Responder chamado..."
        value={comment}
        onChange={(e)=>setComment(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 mt-2 rounded"
        onClick={sendComment}
      >
        Enviar comentário
      </button>

      <button
        onClick={deleteTicket}
        className="bg-red-600 text-white px-4 py-2 rounded mt-4"
      >
        Deletar Ticket
      </button>

      <button
onClick={() => updateStatus("IN_PROGRESS")}
className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
>
In Progress
</button>

<button
onClick={() => updateStatus("RESOLVED")}
className="bg-green-600 text-white px-3 py-1 rounded"
>
Resolver
</button>

    </div>
  )
}