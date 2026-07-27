

import { pool } from '../database/postgres.js';

type Task = {
  id: number;
  title: string;
  done: number;
};

export async function createTasksTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      done BOOLEAN DEFAULT false
    );
  `);
}


export async function seedTasks() {

  const result = await pool.query(
    'SELECT COUNT(*) FROM tasks'
  );

  const count = Number(result.rows[0].count);

  if (count === 0) {

    await pool.query(`
      INSERT INTO tasks (title, done)
      VALUES
      ('Learn Docker', false),
      ('Connect PostgreSQL', false),
      ('Build API', false);
    `);

  }
}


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
