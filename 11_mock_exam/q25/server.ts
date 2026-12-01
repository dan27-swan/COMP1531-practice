// GIVEN - don't change this file. Write your tests in server.test.ts.
import express, { Request, Response } from 'express';
import cors from 'cors';
import { RATES, parkingFee } from './parking.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.get('/rates', (req: Request, res: Response) => {
  res.json(RATES);
});

app.post('/fee', (req: Request, res: Response) => {
  const { minutes, vehicle, weekend } = req.body;
  if (typeof minutes !== 'number' || minutes < 0) {
    res.status(400).json({ error: 'Invalid minutes' });
    return;
  }
  if (vehicle !== 'car' && vehicle !== 'motorbike') {
    res.status(400).json({ error: 'Invalid vehicle' });
    return;
  }
  if (typeof weekend !== 'boolean') {
    res.status(400).json({ error: 'Invalid weekend' });
    return;
  }
  res.json({ fee: parkingFee(minutes, vehicle, weekend) });
});

app.listen(PORT, () => {
  console.log(`Q25 server listening on http://localhost:${PORT}`);
});
