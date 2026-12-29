import express from 'express';
import prisma from './config/db.js';
import applicationRouter from './routes/application.routes.js';
import userRouter from './routes/user.routes.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
import { authMiddleware } from './middleware/auth.middleware.js';

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use('/applications', authMiddleware, applicationRouter);
app.use('/users', userRouter);

app.get('/', (req, res) => {
  res.json({
    message: 'Job Application Tracker API is running!',
  });
});

app.get('/test-db', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Database connection failed' });
  }
});
app.use(errorMiddleware);
export default app;
