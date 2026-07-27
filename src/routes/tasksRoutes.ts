import express from 'express';
const router = express.Router();
import * as tasksService from '../services/tasksService.js';

router.get('/', tasksService.getTasks);
router.get('/:id', tasksService.getTasksById);
router.post('/', tasksService.createTask)


export default router;
