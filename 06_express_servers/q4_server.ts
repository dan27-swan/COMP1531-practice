// 06 q4 - make this working to-do API persist across restarts. See README.md.
// Check: python3 check.py 06 q4     Run by hand: npx tsx 06_express_servers/q4_server.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);
const DATA_FILE = process.env.DATA_FILE ?? 'q4_data.json';

type Todo = { todoId: number; title: string; done: boolean };

let todos: Todo[] = [];
let nextId = 1;

// TODO: load the data from DATA_FILE when the server starts, and save it after every change.
// (`fs` is imported for you.)

app.delete('/clear', (req: Request, res: Response) => {
  todos = [];
  nextId = 1;
  res.json({});
});

app.post('/todos', (req: Request, res: Response) => {
  const title = req.body.title;
  if (typeof title !== 'string' || title.trim() === '') {
    res.status(400).json({ error: 'Invalid title' });
    return;
  }
  const todo = { todoId: nextId, title: title.trim(), done: false };
  nextId += 1;
  todos.push(todo);
  res.json({ todoId: todo.todoId });
});

app.get('/todos', (req: Request, res: Response) => {
  res.json({ todos });
});

app.put('/todos/:todoId', (req: Request, res: Response) => {
  const todo = todos.find(t => t.todoId === Number(req.params.todoId));
  if (todo === undefined) {
    res.status(404).json({ error: 'No such todo' });
    return;
  }
  if (typeof req.body.done !== 'boolean') {
    res.status(400).json({ error: 'done must be true or false' });
    return;
  }
  todo.done = req.body.done;
  res.json({});
});

app.listen(PORT, () => {
  console.log(`06 q4 server listening on http://localhost:${PORT}`);
});
