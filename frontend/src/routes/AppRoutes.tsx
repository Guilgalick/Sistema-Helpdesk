import { Routes, Route } from "react-router-dom"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import CreateTicket from "../pages/CreateTicket"
import TicketDetail from "../pages/TicketDetail"


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tickets/new" element={<CreateTicket />} />
      <Route path="/tickets/:id" element={<TicketDetail />} />
    </Routes>
  )
}