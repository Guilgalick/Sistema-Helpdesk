import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/authRoutes"
import ticketRoutes from "./routes/ticketRoutes"
import commentRoutes from "./routes/commentRoutes"



dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/auth", authRoutes)
app.use("/tickets", ticketRoutes)
app.use("/comments", commentRoutes)

app.get("/", (req, res) => {
  res.send("HelpDesk API Running 🚀")
})

app.listen(3000, () => {
  console.log("Server running on port 3000")
})