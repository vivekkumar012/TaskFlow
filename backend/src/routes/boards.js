import express from 'express';

import { protect } from '../middlewares/auth.js';
import { getBoards, createBoard, getBoard, updateBoard, deleteBoard, addMember, searchTasks } from '../controllers/boardController.js';
import { createList, getLists } from '../controllers/listController.js';

const router = express.Router();

router.use(protect);
router.route('/')
    .get(getBoards)
    .post(createBoard);

router.route('/:id')
    .get(getBoard)
    .put(updateBoard)
    .delete(deleteBoard);

router.post("/:id/members", addMember);
router.get("/:id/tasks/search", searchTasks);
router.get("/:id/lists", getLists);
router.post("/:id/lists", createList);

export default router;