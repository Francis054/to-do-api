import app from './src/app';

import {
  createTasksTable,
  seedTasks,
} from './src/repositories/tasksRepository';

async function startServer() {
  await createTasksTable();
  await seedTasks();
  const port = process.env.PORT;
  app.listen(port, () => {
    console.log(`Server running on ${port}`);
  });
}

startServer();
