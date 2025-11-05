import dotenv from 'dotenv'
import express from 'express'
import productRouter from './routes/product'
import orderRouter from './routes/order'

dotenv.config()

const app = express()
app.use(express.json())

app.use('/api/v1', productRouter)
app.use('/api/v1', orderRouter)

app.listen(process.env.PORT || 3000, () => {
  console.log('server is running')
})