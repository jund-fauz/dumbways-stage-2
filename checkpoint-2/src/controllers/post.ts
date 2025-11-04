import { Request, Response } from 'express'
import { prisma } from '../connection/client'

export const getPosts = async (req: Request, res: Response) => {
	try {
		const posts = await prisma.post.findMany()
		res.status(200).json(posts)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

export const createPost = async (req: Request, res: Response) => {
	try {
		const { title, content, userId } = req.body
		const post = await prisma.post.create({
			data: {
				title,
				content,
				userId: parseInt(userId)
			}
		})
		res.status(201).json(post)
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
		res.status(200).send()
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}

export const changePost = async (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id)
		const { title, content, userId } = req.body
		const post = await prisma.post.update({
			where: { id },
			data: {
				title,
				content,
				userId: parseInt(userId)
			}
		})
		res.status(200).json(post)
	} catch (error) {
		res.status(500).json({ message: 'Internal server error' })
	}
}
