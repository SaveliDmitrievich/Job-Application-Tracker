import express from 'express';
import prisma from './config/db.js';

const app = express();
app.use(express.json());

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

export default app;
