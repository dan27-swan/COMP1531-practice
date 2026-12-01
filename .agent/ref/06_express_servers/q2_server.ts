import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear, classCreate, classList, classBook, classCancel, classRemove, HttpError } from './q2_gym.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

function handle(res: Response, fn: () => object) {
  try {
    res.json(fn());
  } catch (e) {
    const err = e as HttpError;
    res.status(err.status ?? 500).json({ error: err.message });
  }
}

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

app.post('/classes', (req: Request, res: Response) => {
  handle(res, () => classCreate(req.body.name, req.body.capacity));
});

app.get('/classes', (req: Request, res: Response) => {
  handle(res, () => classList());
});

app.post('/classes/:classId/bookings', (req: Request, res: Response) => {
  handle(res, () => classBook(Number(req.params.classId), req.body.member));
});

app.delete('/classes/:classId/bookings', (req: Request, res: Response) => {
  handle(res, () => classCancel(Number(req.params.classId), req.query.member as string));
});

app.delete('/classes/:classId', (req: Request, res: Response) => {
  handle(res, () => classRemove(Number(req.params.classId)));
});

app.listen(PORT, () => {
  console.log(`06 q2 server listening on http://localhost:${PORT}`);
});
