import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear, register, login, logout, noteCreate, noteList, noteDelete, HttpError } from './q3_notes.ts';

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

const tokenOf = (req: Request) => req.header('token') ?? '';

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

app.post('/auth/register', (req: Request, res: Response) => {
  handle(res, () => register(req.body.email, req.body.password));
});

app.post('/auth/login', (req: Request, res: Response) => {
  handle(res, () => login(req.body.email, req.body.password));
});

app.post('/auth/logout', (req: Request, res: Response) => {
  handle(res, () => logout(tokenOf(req)));
});

app.post('/notes', (req: Request, res: Response) => {
  handle(res, () => noteCreate(tokenOf(req), req.body.text));
});

app.get('/notes', (req: Request, res: Response) => {
  handle(res, () => noteList(tokenOf(req)));
});

app.delete('/notes/:noteId', (req: Request, res: Response) => {
  handle(res, () => noteDelete(tokenOf(req), Number(req.params.noteId)));
});

app.listen(PORT, () => {
  console.log(`06 q3 server listening on http://localhost:${PORT}`);
});
