import { Request, Response } from 'express'
import { prisma } from '../connection/client'

export const getPosts = async (req: Request, res: Response) => {
	const { category } = req.query
	try {
		const posts = await prisma.post.findMany({
			where: {
				Category: {
					name: category as string || undefined
				}
			}
		})
		res.status(200).json({ message: 'Posts retrieved successfully', data: posts })
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

export const createPost = async (req: Request, res: Response) => {
	try {
		const { title, content, userId, categoryId } = req.body
		const post = await prisma.post.create({
			data: {
				title,
				content,
				userId: parseInt(userId),
				categoryId: parseInt(categoryId)
			}
		})
		res.status(201).json({ message: 'Post created successfully', data: post })
	} catch (error: any) {
		res.status(500).json({ message: error.message })
	}
}

export const deletePost = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id)
		await prisma.post.delete({
			where: { id }
		})
		res.status(200).json({ message: 'Post deleted successfully' })
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

export const changePost = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id)
		const { title, content, userId, categoryId } = req.body
		const post = await prisma.post.update({
			where: { id },
			data: {
				title,
				content,
				userId: parseInt(userId),
				categoryId: parseInt(categoryId)
			}
		})
		res.status(200).json({ message: 'Post updated successfully', data: post })
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

export const getCommentByPostId = async (req: Request, res: Response) => {
	const postId = parseInt(req.params.id)
	try {
		const comments = await prisma.comment.findMany({
			where: { postId }
		})
		res.status(200).json({ message: 'Comments retrieved successfully', data: comments })
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

export const getCommentSummary = async (req: Request, res: Response) => {
	const { limit, offset, userId, postId } = req.query
	const filters: any = {}
	if (userId) {
		filters.userId = parseInt(userId as string)
	}
	if (postId) {
		filters.postId = parseInt(postId as string)
	}
	try {
		const summary = await prisma.comment.groupBy({
			by: ['postId'],
			where: filters,
			_count: { id: true },
			orderBy: {
				postId: 'asc'
			},
			take: limit ? parseInt(limit as string) : undefined,
			skip: offset ? parseInt(offset as string) : undefined,
		})
		res.status(200).json({ message: 'Comment summary retrieved successfully', data: summary })
	} catch (error: any) {
		res.status(500).json({ message: error.message })
	}
}