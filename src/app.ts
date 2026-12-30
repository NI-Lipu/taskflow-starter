import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"

import { userRouter } from "./modules/user/user.routes"
import Request from "express"
import Response from "express"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	})
})

app.use("/api/users", userRouter)

//Not found route
app.use((_req: Request, res: Response) => {
	res.status(404).json({ message: "Route not found" })
})
