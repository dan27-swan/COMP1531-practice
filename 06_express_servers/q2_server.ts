// 06 q2 b) - wrap the backend in routes. See README.md and q2_swagger.yaml.
// Check: python3 check.py 06 q2     Run by hand: npx tsx 06_express_servers/q2_server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear } from './q2_gym.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

// TODO: POST /classes, GET /classes, POST /classes/:classId/bookings,
//       DELETE /classes/:classId/bookings, DELETE /classes/:classId

app.listen(PORT, () => {
  console.log(`06 q2 server listening on http://localhost:${PORT}`);
});
