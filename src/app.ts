import express, { type Request, type Response, type Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from '../openapi.json' with { type: 'json' };
import router from './routes/tasksRoutes.js';


const app: Express = express();

app.use(express.json());

app.use('/tasks', router);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default app;
