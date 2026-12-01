import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.get('/echo', (req: Request, res: Response) => {
  const message = req.query.message;
  if (typeof message !== 'string' || message === '') {
    res.status(400).json({ error: 'message is required' });
    return;
  }
  res.json({ message });
});

app.get('/square/:n', (req: Request, res: Response) => {
  const n = Number(req.params.n);
  if (Number.isNaN(n)) {
    res.status(400).json({ error: 'n must be a number' });
    return;
  }
  res.json({ result: n * n });
});

app.post('/sum', (req: Request, res: Response) => {
  const numbers = req.body.numbers;
  if (!Array.isArray(numbers) || !numbers.every(x => typeof x === 'number')) {
    res.status(400).json({ error: 'numbers must be an array of numbers' });
    return;
  }
  res.json({ sum: numbers.reduce((a: number, b: number) => a + b, 0) });
});

app.get('/greet/:name', (req: Request, res: Response) => {
  const greeting = `Hello, ${req.params.name}!`;
  res.json({ greeting: req.query.shout === 'true' ? greeting.toUpperCase() : greeting });
});

app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`06 q1 server listening on http://localhost:${PORT}`);
});
