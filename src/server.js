import express from 'express'
import "dotenv/config"
import cors from 'cors'
import { router } from './routes/index.js'
const server = express()
const PORT = process.env.PORT || 3000

server.use(cors())
server.use(express.json())

server.use(router)

server.listen(PORT, () => console.log(`Server is running on port ${PORT}`))

