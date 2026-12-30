import { Router } from "express"
import { validateRequest } from "../../middleware/validateRequest"
import * as userController from "./user.controller"
import { createUserSchema, updateUserSchema } from "./user.validation"


export const userRouter = Router()

userRouter.post(
	"/",
	validateRequest(createUserSchema),
	userController.createUser,
)
userRouter.get("/", userController.getAllUsers)
userRouter.get("/:id", userController.getUserById)
userRouter.patch("/:id", validateRequest(updateUserSchema), userController.updateUser)
userRouter.delete("/:id", userController.deleteUser)
