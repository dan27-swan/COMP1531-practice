// GIVEN - don't change this file. Write your tests in q2_server.test.ts.
import express, { Request, Response } from 'express';
import cors from 'cors';
import { clear, productAdd, productList, findProduct, cartAdd, cartView, HttpError } from './q2_shop.ts';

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

app.delete('/clear', (req: Request, res: Response) => {
  res.json(clear());
});

app.post('/products', (req: Request, res: Response) => {
  handle(res, () => productAdd(req.body.name, req.body.price));
});

app.get('/products', (req: Request, res: Response) => {
  handle(res, () => {
    const raw = req.query.maxPrice;
    if (raw === undefined) {
      return productList();
    }
    const maxPrice = Number(raw);
    if (typeof raw !== 'string' || raw === '' || Number.isNaN(maxPrice)) {
      throw new HttpError(400, 'Invalid maxPrice');
    }
    return productList(maxPrice);
  });
});

app.post('/cart', (req: Request, res: Response) => {
  handle(res, () => {
    const productId = Number(req.body.productId);
    if (findProduct(productId) === undefined) {
      throw new HttpError(404, 'No such product');
    }
    return cartAdd(productId, req.body.quantity);
  });
});

app.get('/cart', (req: Request, res: Response) => {
  handle(res, () => cartView());
});

app.listen(PORT, () => {
  console.log(`07 q2 server listening on http://localhost:${PORT}`);
});
