import express from 'express';
import { protect } from '../middlewares/auth.js';
const router = express.Router();

import { deleteTask, getTask, getTasksByList, moveTask, updateTask } from '../controllers/taskController.js';

router.get("/:id", protect, getTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);
router.put("/:id/move", protect, moveTask);

export default router;