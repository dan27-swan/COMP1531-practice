import express, { Request, Response } from 'express';
import cors from 'cors';
import fs from 'fs';

const app = express();
app.use(express.json());
app.use(cors());

const PORT = Number(process.env.PORT ?? 3000);
const DATA_FILE = process.env.DATA_FILE ?? 'q4_data.json';

type Todo = { todoId: number; title: string; done: boolean };
type Data = { todos: Todo[]; nextId: number };

let data: Data = { todos: [], nextId: 1 };

function load() {
  if (fs.existsSync(DATA_FILE)) {
    data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  }
}

function save() {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data));
}

app.delete('/clear', (req: Request, res: Response) => {
  data = { todos: [], nextId: 1 };
  save();
  res.json({});
});

app.post('/todos', (req: Request, res: Response) => {
  const title = req.body.title;
  if (typeof title !== 'string' || title.trim() === '') {
    res.status(400).json({ error: 'Invalid title' });
    return;
  }
  const todo = { todoId: data.nextId, title: title.trim(), done: false };
  data.nextId += 1;
  data.todos.push(todo);
  save();
  res.json({ todoId: todo.todoId });
});

app.get('/todos', (req: Request, res: Response) => {
  res.json({ todos: data.todos });
});

app.put('/todos/:todoId', (req: Request, res: Response) => {
  const todo = data.todos.find(t => t.todoId === Number(req.params.todoId));
  if (todo === undefined) {
    res.status(404).json({ error: 'No such todo' });
    return;
  }
  if (typeof req.body.done !== 'boolean') {
    res.status(400).json({ error: 'done must be true or false' });
    return;
  }
  todo.done = req.body.done;
  save();
  res.json({});
});

load();

app.listen(PORT, () => {
  console.log(`06 q4 server listening on http://localhost:${PORT}`);
});
