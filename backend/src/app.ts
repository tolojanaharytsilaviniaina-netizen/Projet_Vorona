import express, { NextFunction, Request, Response } from 'express';
import cors from 'cors';

import authRoutes from './routes/Auth.routes';
export const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/sante', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);

app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: status === 500 ? 'Erreur serveur' : err.message });
});