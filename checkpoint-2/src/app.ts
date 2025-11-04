import express from 'express'
import postRouter from './routes/post'
import userRouter from './routes/user'
import dotenv from 'dotenv'

const app = express()
dotenv.config()

app.use(express.json())
app.use('/api/v1', postRouter)
app.use('/api/v1', userRouter)

app.listen(process.env.PORT, () => {
	console.log('Server is running')
})
