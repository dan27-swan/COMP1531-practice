// 06 q2 b) - wrap the backend in routes. See README.md and q2_swagger.yaml.
// Check: python3 check.py 06 q2     Run by hand: npx tsx 06_express_servers/q2_server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import { classCreate, classList, classBook, classCancel, classRemove, clear, HttpError } from './q2_gym.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

app.post('/classes', (req: Request, res: Response) => {
  const data = req.body;
  try {
    const result = classCreate(data.name, data.capacity);
    res.json(result);
  } catch (err) {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    throw err;
  }
});

app.get('/classes', (req: Request, res: Response) => {
  try {
    const result = classList();
    res.json(result);
  } catch (err) {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    throw err;
  }
});
app.post('/classes/:classId/bookings', (req: Request, res: Response) => {
  const data = req.body;
  const rawClassId = typeof req.params.classId === 'string' ? req.params.classId : NaN;
  const classId = Number(rawClassId);
  try {
    const result = classBook(classId, data.member);
    res.json(result);
  } catch (err) {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    throw err;
  }
});

app.delete('/classes/:classId/bookings', (req: Request, res: Response) => {
  const rawClassId = typeof req.params.classId === 'string' ? req.params.classId : NaN;
  const classId = Number(rawClassId);
  const member = typeof req.query.member === 'string' ? req.query.member : '';

  try {
    const result = classCancel(classId, member);
    res.json(result);
  } catch (err) {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    throw err;
  }
});

app.delete('/classes/:classId', (req: Request, res: Response) => {
  const rawClassId = typeof req.params.classId === 'string' ? req.params.classId : NaN;
  const classId = Number(rawClassId);

  try {
    const result = classRemove(classId);
    res.json(result);
  } catch (err) {
    if (err instanceof HttpError) {
      res.status(err.status).json({ error: err.message });
      return;
    }
    throw err;
  }
});

// TODO: POST /classes, GET /classes, POST /classes/:classId/bookings,
//       DELETE /classes/:classId/bookings, DELETE /classes/:classId

app.listen(PORT, () => {
  console.log(`06 q2 server listening on http://localhost:${PORT}`);
});
