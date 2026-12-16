import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import taskRoute from './modules/tasks/task.route.js';
import errorHandler from './middlewares/ErrorHandler.js';
import dotenv from 'dotenv'
import userRoute from './modules/users/user.routes.js';

const app = express();

dotenv.config()
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(errorHandler)
app.get('/health', (_req,res) => res.json({ ok: true }));
app.use('/api/tasks', taskRoute);
app.use('/api/auth', userRoute);


// TODO (Senior): Mount authentication and user-task routes here.
app.use((req,res) => res.status(404).json({error:'Route not found'}));
const port = Number(process.env.PORT || 3001);
if (process.env.NODE_ENV !== 'test') app.listen(port, () => console.log(`Backend listening on ${port}`));
export default app;
