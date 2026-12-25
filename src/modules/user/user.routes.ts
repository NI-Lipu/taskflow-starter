import { Router } from "express"
import * as userController from "./user.controller"

export const userRouter = Router()

userRouter.post("/", userController.createUser)
userRouter.get("/", userController.getAllUsers)
userRouter.get("/:id", userController.getUserById)
