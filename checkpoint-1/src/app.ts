import dotenv from 'dotenv'
import express from 'express'
import authRoutes from './routes/auth'
import productRoutes from './routes/product'

dotenv.config()

const app = express()
app.use(express.json())
app.use("/products", productRoutes)
app.use("/auth", authRoutes)

app.listen(process.env.PORT || 3000, () => {
	console.log('server is running')
})
