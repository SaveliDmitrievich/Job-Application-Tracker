import express from 'express';
import applicationRouter from './routes/application.routes.js';
import userRouter from './routes/user.routes.js';
import { errorMiddleware } from './middleware/error.middleware.js';
import cookieParser from 'cookie-parser';
import { authMiddleware } from './middleware/auth.middleware.js';
import cors from 'cors';

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use('/applications', authMiddleware, applicationRouter);
app.use('/users', userRouter);

app.get('/', (req, res) => {
  res.json({
    message: 'Job Application Tracker API is running!',
  });
});

app.use(errorMiddleware);
export default app;
