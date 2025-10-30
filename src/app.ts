

import express, { Application, Request, Response } from 'express';
import { createDatabase } from './models';

export const app: Application = express();
const PORT: number = 3005;

// Initialize SQLite + Sequelize and sync models
const inTest = process.env.NODE_ENV === 'test';
const { sequelize } = createDatabase({ inMemory: inTest });
sequelize.sync().then(() => {
  console.log('Database synchronized');
}).catch((err) => {
  console.error('Database sync error:', err);
});

app.get('/', (_: Request, res: Response) => {
  res.send('Hello, TypeScript + Express!');
});

// Only start server when not under test
if (!inTest) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

