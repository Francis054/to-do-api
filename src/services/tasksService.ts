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

export const getTasks = async (req: Request, res: Response): Promise<void> => {
  const tasks = await tasksRepository.getTasks();

  res.status(200).json({
    tasks,
  });
};

export const getTasksById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({
      error: 'Invalid task id',
    });
    return;
  }

  const task = await tasksRepository.getTasksById(id);

  if (!task) {
    res.status(404).json({
      error: `Task ${id} not found`,
    });
    return;
  }

  res.status(200).json(task);
};

export const createTask = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const { title, done } = req.body;

  if (typeof title !== 'string') {
    res.status(400).json({
      message: 'Title is required',
    });
    return;
  }

  const task = await tasksRepository.createTask(title, done);

  res.status(201).json({
    task,
  });
};

export const updateTasksById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const id = Number(req.params.id);

  const { title, done } = req.body;

  if (typeof title !== 'string') {
    res.status(400).json({
      message: 'Title is required',
    });
    return;
  }

  const task = await tasksRepository.updateTasksById(id, title, done);

  res.status(200).json({
    task,
  });
};

export const deleteTasksById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({
      message: 'Invalid task id',
    });
    return;
  }

  await tasksRepository.deleteTasksById(id);

  res.status(204).send();
};
