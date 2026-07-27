import { Request, Response } from 'express';
import * as tasksRepository from '../repositories/tasksRepository.js';

export const checkVersion = (req: Request, res: Response): void => {
  res.status(200).json({
    name: 'Task API',
    version: '1.0',
    endpoints: '[/tasks]',
  });
};

export const checkStatus = (req: Request, res: Response): void => {
  res.status(200).json({
    status: 'ok',
  });
};

export const getTasks = (req: Request, res: Response): void => {
  const tasks = tasksRepository.getTasks();
  res.status(200).json({
    tasks,
  });
};

export const getTasksById = (req: Request, res: Response) => {
  const id: number = Number(req.params.id);
  const task = tasksRepository.getTasksById(id);

  if (!task) {
    res.status(404).json({
      error: `Task ${id} not found`,
    });
    return;
  }
  res.status(200).json(task);
};

export const createTask = (req: Request, res: Response) => {
  const { title, done } = req.body;

  if (!title || !done) {
    res.status(400).json({
      message: 'Title and Done are required',
    });
    return;
  }

  const task = tasksRepository.createTask(title, done);
  res.status(201).json({
    task,
  });
};

export const updateTasksById = (req: Request, res: Response): void => {
  const id = Number(req.params.id);

  const { title, done } = req.body;

  if (!title || !done) {
    res.status(400).json({
      message: 'Title and Done are required',
    });
    return;
  }

  const task = tasksRepository.updateTasksById(id, title, done);

  res.status(200).json({
    task,
  });
};

export const deleteTasksById = (req: Request, res: Response) => {
  const id: number = Number(req.params.id);
  const deleteTask = tasksRepository.deleteTasksById(id);
  res.status(200).json('deleted successfully');
};
