import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"


export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

   async function handleLogin(e: React.FormEvent) {
    e.preventDefault()

    try {

      const response = await api.post("/auth/login", {
        email,
        password
      })

      const token = response.data.token

      localStorage.setItem("token", token)

      navigate("/dashboard")

    } catch (error) {
      alert("Login inválido")
    }
  }

 return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-xl shadow-md w-96"
      >
        
        <h1 className="text-2xl font-bold mb-6 text-center">
          Sistema de Chamados
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          className="w-full border p-2 rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Entrar
        </button>

    </form>

    </div>
  )
}