import { Router } from "express"
import UserController from "./user.controller.js"
import { validate } from "../../middlewares/Validate.js"
import userValidationSchema from "./user.schema.js"
import TaskController from "../tasks/task.controller.js"

const userRoute = Router()
const userController = new UserController()
const taskController = new TaskController()
userRoute.post("/login", validate(userValidationSchema), userController.login)
userRoute.post("/users/:id/tasks", validate(userValidationSchema), taskController.findUserTaskById)


export default userRoute



