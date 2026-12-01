// 06 q3 b) - routes. See README.md.
// Check: python3 check.py 06 q3     Run by hand: npx tsx 06_express_servers/q3_server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear } from './q3_notes.ts';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

// TODO: POST /auth/register, POST /auth/login, POST /auth/logout,
//       POST /notes, GET /notes, DELETE /notes/:noteId
// The token comes from the request header called "token": req.header('token')

app.listen(PORT, () => {
  console.log(`06 q3 server listening on http://localhost:${PORT}`);
});
