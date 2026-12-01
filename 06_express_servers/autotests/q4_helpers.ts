import request from 'sync-request-curl';

const URL = process.env.SERVER_URL ?? 'http://localhost:3000';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';
export function call(method: Method, path: string, data: object = {}) {
  const options = method === 'GET' || method === 'DELETE' ? { qs: data } : { json: data };
  const res = request(method, `${URL}${path}`, options);
  let body;
  try {
    body = JSON.parse(res.body.toString());
  } catch {
    body = res.body.toString();
  }
  return { status: res.statusCode, body };
}
