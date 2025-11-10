import dotenv from 'dotenv'
import express from 'express'
import productRouter from './routes/product'
import authRouter from './routes/auth'
import { corsOptions } from './middleware/cors'

dotenv.config()

const app = express()
app.use(express.json())
app.use(corsOptions)
app.use('/', productRouter)
app.use('/', authRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log('server is running')
})