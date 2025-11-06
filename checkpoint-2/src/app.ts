import dotenv from 'dotenv'
import express from 'express'
import productRouter from './routes/product'
import orderRouter from './routes/order'

dotenv.config()

const app = express()
app.use(express.json())
app.use('/api/v1', productRouter)
app.use('/api/v1', orderRouter)
app.use((error: any, req: any, res: any, next: any) => { 
  res.status(error.status || 500).json({ error: error.message || 'Internal Server Error' })
})


app.listen(process.env.PORT || 3000, () => {
  console.log('server is running')
})