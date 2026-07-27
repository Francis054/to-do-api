import db, { type Task } from './db.js';

export const getTasks = (): Task[] => {
  const allTask = db.prepare('SELECT * FROM tasks');

  return allTask.all() as Task[];
};

export const getTasksById = (id: number): Task | undefined => {
  const task = db.prepare('SELECT * FROM tasks WHERE id = ?');

  return task.get(id) as Task | undefined;
};

export const createTask = (title: string, done: boolean) => {
  const newTask = db.prepare('INSERT INTO tasks (title, done) VALUES (?,?)');

  const result = newTask.run(title, done ? 1 : 0);

  return {
    id: result.lastInsertRowid,
    title,
    done,
  };
};
