import { Router } from "express";
import {
  listTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";
import { validateObjectId } from "../middleware/validateObjectId.js";

const router = Router();

router.route("/").get(listTasks).post(createTask);

router
  .route("/:id")
  .all(validateObjectId)
  .get(getTaskById)
  .patch(updateTask)
  .delete(deleteTask);

export default router;
