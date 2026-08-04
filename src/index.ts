import app from './app.js';

import {
  createTasksTable,
  seedTasks,
} from './repositories/tasksRepository.js';

async function startServer() {
  await createTasksTable();
  await seedTasks();
  const port = process.env.PORT;
  app.listen(port, () => {
    console.log(`Server running on ${port}`);
  });
}

startServer();
