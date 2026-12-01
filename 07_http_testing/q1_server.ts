// GIVEN - don't change this file. Write your tests in q1_server.test.ts.
import express, { Request, Response } from 'express';
import cors from 'cors';
import { RIDES, rideDecision } from './q1_rides.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.get('/rides', (req: Request, res: Response) => {
  res.json({ rides: RIDES });
});

app.post('/rides/:ride/check', (req: Request, res: Response) => {
  const { age, heightCm, withAdult } = req.body;
  if (typeof age !== 'number' || age <= 0) {
    res.status(400).json({ error: 'age must be a positive number' });
    return;
  }
  if (typeof heightCm !== 'number' || heightCm <= 0) {
    res.status(400).json({ error: 'heightCm must be a positive number' });
    return;
  }
  if (typeof withAdult !== 'boolean') {
    res.status(400).json({ error: 'withAdult must be true or false' });
    return;
  }
  res.json({ decision: rideDecision(req.params.ride as string, { age, heightCm, withAdult }) });
});

app.listen(PORT, () => {
  console.log(`07 q1 server listening on http://localhost:${PORT}`);
});
