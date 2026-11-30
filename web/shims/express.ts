// A tiny Express look-alike: the app's routes register on it, and the browser's fetch() calls are routed to them.
type Handler = (req: any, res: any, next: (err?: unknown) => void) => unknown;
type ErrHandler = (err: unknown, req: any, res: any, next: (err?: unknown) => void) => unknown;
interface Layer { method: string | null; path: string | null; keys: string[]; re: RegExp | null; prefix: boolean; handlers: Array<Handler | ErrHandler>; }

function compile(path: string, prefix: boolean) {
  const keys: string[] = [];
  if (path === '*') return { re: /^.*$/, keys };
  const src = path.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\/:(\w+)/g, (_m, k) => { keys.push(k); return '/([^/]+)'; });
  return { re: new RegExp('^' + src + (prefix ? '(?:/.*)?$' : '/?$')), keys };
}

export class BrowserResponse {
  statusCode = 200; headers: Record<string, string> = {}; body: string | null = null; headersSent = false;
  redirectTo: string | null = null; sentFile: string | null = null;
  private done!: () => void; finished = new Promise<void>((r) => (this.done = r));
  status(code: number) { this.statusCode = code; return this; }
  setHeader(k: string, v: string) { this.headers[k.toLowerCase()] = String(v); return this; }
  json(obj: unknown) { this.headers['content-type'] = 'application/json'; return this.end(JSON.stringify(obj ?? null)); }
  send(body: unknown) { return this.end(typeof body === 'string' ? body : JSON.stringify(body)); }
  sendFile(p: string) { this.sentFile = p; this.statusCode = 404; return this.end(JSON.stringify({ error: 'File not available in the web version' })); }
  redirect(a: number | string, b?: string) { this.redirectTo = String(b ?? a); this.statusCode = typeof a === 'number' ? a : 302; return this.end(''); }
  end(body = '') { if (!this.headersSent) { this.body = body; this.headersSent = true; this.done(); } return this; }
}

function createApp() {
  const stack: Layer[] = [];
  const add = (method: string | null, prefix: boolean) => (path: any, ...handlers: any[]) => {
    if (typeof path === 'function') { handlers.unshift(path); path = null; }
    const c = path ? compile(path, prefix) : { re: null, keys: [] };
    stack.push({ method, path, keys: c.keys, re: c.re, prefix, handlers: handlers.flat() });
    return app;
  };
  const app: any = {
    use: add(null, true), get: add('GET', false), post: add('POST', false), put: add('PUT', false),
    patch: add('PATCH', false), delete: add('DELETE', false), listen() {}, set() {},
    async handle(req: any, res: BrowserResponse) {
      const queue: Array<{ fn: any; params: Record<string, string> }> = [];
      for (const layer of stack) {
        if (layer.method && layer.method !== req.method) continue;
        let params: Record<string, string> = {};
        if (layer.re) {
          const m = layer.re.exec(req.path);
          if (!m) continue;
          layer.keys.forEach((k, i) => (params[k] = decodeURIComponent(m[i + 1])));
        }
        for (const fn of layer.handlers) queue.push({ fn, params });
      }
      let i = 0;
      const next = async (err?: unknown): Promise<void> => {
        while (i < queue.length) {
          const { fn, params } = queue[i++];
          const isErr = fn.length === 4;
          if (Boolean(err) !== isErr) continue;
          req.params = params;
          try {
            let called = false;
            const n = (e?: unknown) => { called = true; return next(e); };
            const out = isErr ? fn(err, req, res, n) : fn(req, res, n);
            if (out && typeof out.then === 'function') await out;
            return;
          } catch (e) { return next(e); }
        }
        if (!res.headersSent) res.status(err ? 500 : 404).json({ error: err instanceof Error ? err.message : 'Not found' });
      };
      await next();
    },
  };
  return app;
}
const express: any = createApp;
express.json = () => (_req: any, _res: any, next: any) => next();
express.static = () => (_req: any, _res: any, next: any) => next();
export default express;
export type Request = any; export type Response = any; export type NextFunction = any;
