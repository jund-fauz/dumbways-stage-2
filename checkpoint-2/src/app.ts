import dotenv from 'dotenv'
import express from 'express'
import productRouter from './routes/product'
import authRouter from './routes/auth'

dotenv.config()

const app = express()
app.use(express.json())
app.use('/', productRouter)
app.use('/', authRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log('server is running')
})