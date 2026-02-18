import express from 'express';

const router = express.Router();

import { protect } from '../middlewares/auth.js';
import { deleteList, reorderLists, updateList } from '../controllers/listController.js';
import { createTask, getTasksByList } from '../controllers/taskController.js';

router.put("/reorder", protect, reorderLists);
router.put("/:id", protect, updateList);
router.delete("/:id", protect, deleteList);
router.get("/:listId/tasks", protect, getTasksByList);
router.post("/:listId/tasks", protect, createTask);

export default router;