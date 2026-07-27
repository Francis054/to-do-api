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

  if (title == '' || done == '') {
    return res.status(400).json('Title and Done is required');
  }

  const task = tasksRepository.createTask(title, done);
  res.status(201).json({
    task,
  });
};

//   export const createTasksById = (req: Request, res: Response) => {
//     const title: string = req.body.title;

//     if (title == '') {
//       res.status(400).json('title is empty');
//       return;
//     }

//     const newTask: Task = {
//       id: tasks.length + 1,
//       title,
//       done: false,
//     };
//     tasks.push(newTask);
//     res.status(201).json(newTask);
//   };

//   export const getTasksById = (req: Request, res: Response) => {
//     const id = Number(req.params.id);
//     if (
//       typeof req.body.title !== 'string' ||
//       req.body.title.trim() === '' ||
//       typeof req.body.done !== 'boolean'
//     ) {
//       res.status(400).json({
//         error: 'Title must be a non-empty string and done must be a boolean.',
//       });
//       return;
//     }
//     const task = tasks.find((task) => task.id === id);

//     if (!task) {
//       res.status(404).json({
//         error: `Task ${id} not found`,
//       });
//       return;
//     }
//     task.title = req.body.title;
//     task.done = req.body.done;
//     res.status(200).json(task);
//   };

//   export const getTasksById = (req: Request, res: Response) => {
//     const id = Number(req.params.id);
//     const index = tasks.findIndex((task) => task.id === id);

//     if (index === -1) {
//       res.status(404).json({
//         error: `Task ${id} not found`,
//       });
//       return;
//     }
//     const deletedTask = tasks.splice(index, 1)[0];
//     res.status(200).json({
//       message: 'Task deleted successfully',
//     });
//   };
// };
