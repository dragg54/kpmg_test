import { Router } from "express"
import authenticate from "../../middlewares/Authenticate.js"
import TaskController from "./task.controller.js"
import { validate } from "../../middlewares/Validate.js"
import taskValidationSchema from "./task.validation.js"

const taskRoute = Router()
const taskController = new TaskController()

taskRoute.post("/", authenticate, validate(taskValidationSchema), taskController.createTask)
taskRoute.get("/", authenticate, taskController.findTasks)
taskRoute.get("/:id", authenticate, taskController.findTaskById)
taskRoute.get("/:id/users", authenticate, taskController.findUserTaskById)
taskRoute.put("/:id", authenticate,validate(taskValidationSchema), taskController.updateTask)
taskRoute.delete("/:id", authenticate,validate(taskValidationSchema), taskController.deleteTask)
taskRoute.patch("/:id/status", authenticate, taskController.updateTaskStatus)

export default taskRoute