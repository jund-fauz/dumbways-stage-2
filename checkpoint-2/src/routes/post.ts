import express from 'express'
import {
	changePost,
	createPost,
	deletePost,
	getPosts,
} from '../controllers/post'

const router = express.Router()

router.get('/posts', getPosts)
router.post('/post', createPost)
router.put('/post/:id', changePost)
router.delete('/post/:id', deletePost)

export default router
