import { db } from '../database/postgres.js';

type Task = {
  id: number;
  title: string;
  done: number;
};

export async function createTasksTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS tasks (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      done BOOLEAN DEFAULT false
    );
  `);
}

export async function seedTasks() {
  const result = await db.query('SELECT COUNT(*) FROM tasks');

  const count = Number(result.rows[0].count);

  if (count === 0) {
    await db.query(`
      INSERT INTO tasks (title, done)
      VALUES
      ('Learn Docker', false),
      ('Connect PostgreSQL', false),
      ('Build API', false);
    `);
  }
}

export const getTasks = async (): Promise<Task[]> => {
  const result = await db.query('SELECT * FROM tasks');

  return result.rows as Task[];
};

export const getTasksById = async (id: number): Promise<Task | undefined> => {
  const result = await db.query('SELECT * FROM tasks WHERE id = $1', [id]);

  return result.rows[0] as Task | undefined;
};

export const createTask = async (title: string, done: boolean) => {
  const result = await db.query(
    `
    INSERT INTO tasks (title, done)
    VALUES ($1, $2)
    RETURNING *
    `,
    [title, done],
  );

  return result.rows[0];
};

export const updateTasksById = async (
  id: number,
  title: string,
  done: boolean,
) => {
  const result = await db.query(
    `
    UPDATE tasks
    SET title = $1, done = $2
    WHERE id = $3
    RETURNING *
    `,
    [title, done, id],
  );

  if (result.rows.length === 0) {
    throw new Error('Task not found');
  }

  return result.rows[0];
};
export const deleteTasksById = async (id: number): Promise<void> => {
  const result = await db.query('DELETE FROM tasks WHERE id = $1', [id]);

  if (result.rowCount === 0) {
    throw new Error('Task not found');
  }
};
