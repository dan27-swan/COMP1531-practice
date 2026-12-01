// 06 q1 - params, query and body. See README.md.
// Check: python3 check.py 06 q1     Run by hand: npx tsx 06_express_servers/q1_server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

// TODO: GET /echo, GET /square/:n, POST /sum, GET /greet/:name

app.get('/', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`06 q1 server listening on http://localhost:${PORT}`);
});
