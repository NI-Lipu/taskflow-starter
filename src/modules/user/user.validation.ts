import { z } from "zod"

export const createUserSchema = z.object({
	name: z
		.string("name must be text")
		.trim()
		.min(2, "Name must be at least 2 characters")
		.max(50, "Name cannot exceed 50 characters"),

	age: z.int("Age must be a number").min(0, "Age must be at least 0"),
	email: z
		.string()
		.email("Please provide a valid email address")
		.trim()
		.toLowerCase(),
	phone: z
		.string()
		.regex(
			/^(?:\+8801|01)[3-9]\d{8}$/,
			"Please provide a valid Bangladeshi phone number",
		),
})

export const updateUserSchema = createUserSchema
	.exactPartial()
	.refine(
		(data) => Object.keys(data).length > 0,
		"Send at least one field to update",
	)

export type CreateUserInputYype = z.infer<typeof createUserSchema>
export type UpdateUserInputType = z.infer<typeof updateUserSchema>
