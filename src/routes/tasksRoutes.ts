import express from 'express';
const router = express.Router();
import * as tasksService from '../services/tasksService.js';

router.get('/', tasksService.getTasks);
router.get('/:id', tasksService.getTasksById);
router.post('/', tasksService.createTask)
router.put('/:id', tasksService.updateTasksById);
router.delete('/:id', tasksService.deleteTasksById);


export default router;
