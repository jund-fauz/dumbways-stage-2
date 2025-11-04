import { Request, Response } from 'express'
import { Post, posts } from '../models/post-model'

export const getPosts = (req: Request, res: Response): void => {
	res.json(posts)
}

export const createPost = (req: Request, res: Response): void => {
	const { title, content } = req.body
	const newPost: Post = {
		id: posts.length + 1,
		title,
		content,
	}
	posts.push(newPost)
	res.status(201).json(newPost)
}

export const deletePost = (req: Request, res: Response): void => {
	const postId = parseInt(req.params.id)
	const postIndex = posts.findIndex((post) => post.id === postId)
	if (postIndex !== -1) {
		posts.splice(postIndex, 1)
		res.status(200).send()
	} else {
		res.status(404).json({ message: 'Post not found' })
	}
}
