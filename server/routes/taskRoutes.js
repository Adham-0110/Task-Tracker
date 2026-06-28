import express from 'express';
import {getAllTasks, createTask, updateTask, deleteTask, getStats,} from '../controllers/taskController.js';

const router = express.Router();

router.get('/stats', getStats);

router.route('/').get(getAllTasks).post(createTask);
router.route('/:id').put(updateTask).delete(deleteTask);

export default router;
