import type { Request, Response } from "express"
import { z } from "zod"
import * as userService from "./user.service"
import { createUserSchema } from "./user.validation"

export const createUser = async (req: Request, res: Response) => {
	const parsed = createUserSchema.safeParse(req.body)
	if (!parsed.success) {
		return res.status(400).json({
			success: false,
			message: parsed.error.issues[0]?.message?? "Validation failed",
			error: z.flattenError(parsed.error),
		})
	}

	const result = await userService.createUser(parsed.data)
	if (!result.ok) {
		return res.status(409).json({
			success: false,
			message: result.error,
		})
	}

	return res.status(201).json({
		success: true,
		message: "User created successfully",
		data: result.data,
	})
}

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	return res.status(200).json({
		success: true,
		message: "Users retrived successfully.",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const user = await userService.getUserById(id)

	if (!user) {
		return res.status(404).json({
			success: false,
			message: "User not found",
		})
	}

	return res.status(200).json({
		success: true,
		message: "User retrived successfully.",
		data: user,
	})
}

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.updateUser(id, req.body)
	if (!result.ok) {
		const statusCode = result.reason === "NOT_FOUND" ? 404 : 409
		return res.status(statusCode).json({
			success: false,
			message: result.error,
		})
	}

	return res.status(200).json({
		succcess: true,
		message: "User updated successfully",
		data: result.data,
	})
}
export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const result = await userService.deleteUser(id)
	if (!result) {
		return res.status(404).json({
			success: false,
			message: "User not found",
		})
	}

	return res.status(200).json({
		succcess: true,
		message: "User deleted successfully",
		data: result,
	})
}
