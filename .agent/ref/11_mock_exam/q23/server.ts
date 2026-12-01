import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear, eventCreate, eventList, ticketsBuy, eventView, HttpError } from './events.ts';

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

app.post('/events', (req: Request, res: Response) => {
  handle(res, () => eventCreate(req.body.title, req.body.seats));
});

app.get('/events', (req: Request, res: Response) => {
  handle(res, () => eventList());
});

app.post('/events/:eventId/tickets', (req: Request, res: Response) => {
  handle(res, () => ticketsBuy(Number(req.params.eventId), req.body.name, req.body.count));
});

app.get('/events/:eventId', (req: Request, res: Response) => {
  handle(res, () => eventView(Number(req.params.eventId)));
});

app.listen(PORT, () => {
  console.log(`Q23 server listening on http://localhost:${PORT}`);
});
