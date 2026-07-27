import Database from "better-sqlite3";

export type Task = {
  id: number;
  title: string;
  done: number;
};

const db = new Database("src/tasks.db");

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  );
`);

const row = db.prepare("SELECT COUNT(*) AS count FROM tasks").get() as {
  count: number;
};

if (row.count === 0) {
  const insert = db.prepare(
    "INSERT INTO tasks (title, done) VALUES (?, ?)"
  );

  insert.run("Learn Express", 1);
  insert.run("Learn TypeScript", 0);
  insert.run("Build REST API", 0);
}

export default db;