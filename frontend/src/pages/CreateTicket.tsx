import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"

export default function CreateTicket() {

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const navigate = useNavigate()

  async function handleSubmit(e: any) {
    e.preventDefault()

    try {
      await api.post("/tickets", {
        title,
        description
      })

      navigate("/dashboard")

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="p-8">

      <h1 className="text-2xl font-bold mb-6">
        Novo Chamado
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">

        <input
          type="text"
          placeholder="Título"
          className="border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Descrição"
          className="border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="bg-green-600 text-white p-2 rounded"
        >
          Criar Ticket
        </button>

      </form>

    </div>
  )
}