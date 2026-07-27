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

export const updateTasksById = (id: number, title: string, done: boolean) => {
  const updateTask = db.prepare(
    'UPDATE tasks SET title = ?, done = ? WHERE id = ?',
  );
  const result = updateTask.run(title, done ? 1 : 0, id);

  if (result.changes === 0) {
    throw new Error('Task not found');
  }

  return {
    id,
    title,
    done,
  };
};

export const deleteTasksById = (id: number) => {
  const deleteTask = db.prepare('DELETE FROM tasks WHERE id = ?');
  const result = deleteTask.run(id);
};
