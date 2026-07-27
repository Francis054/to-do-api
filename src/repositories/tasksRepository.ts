import db, { type Task } from './db.js';

export const getTasks = (): Task[] => {
  const allTask = db.prepare('SELECT * FROM tasks');

  return allTask.all() as Task[];
};

export const getTasksById = (id: number): Task | undefined => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?');

  return task.get(id) as Task | undefined;
};


