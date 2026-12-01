// Mock Q23 b) - see QUESTION.md and swagger.yaml
import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear } from './events.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

// TODO: POST /events, GET /events, POST /events/:eventId/tickets, GET /events/:eventId

app.listen(PORT, () => {
  console.log(`Q23 server listening on http://localhost:${PORT}`);
});
