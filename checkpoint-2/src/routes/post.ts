import express from 'express'
import {
	changePost,
	createPost,
	deletePost,
	getCommentByPostId,
	getCommentSummary,
	getPosts,
} from '../controllers/post'

const router = express.Router()

router.get('/posts', getPosts)
router.post('/post', createPost)
router.put('/post/:id', changePost)
router.delete('/post/:id', deletePost)
router.get('/posts/:id/comments', getCommentByPostId)
router.get('/posts/comment-summary', getCommentSummary)

export default router
