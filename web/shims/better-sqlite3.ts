// better-sqlite3-compatible wrapper over sql.js, so the app's server code runs unchanged in the browser.
// Every successful write is reported to globalThis.__onDbWrite so it can be shared and replayed.
type Op = { sql: string; params: unknown };
const g = globalThis as any;

function normValue(v: unknown): unknown {
  if (v === undefined) return null;
  if (typeof v === 'boolean') return v ? 1 : 0;
  if (typeof v === 'bigint') return Number(v);
  if (v instanceof Date) return v.toISOString();
  return v;
}
function normParams(args: unknown[]): any {
  const flat: unknown[] = [];
  for (const a of args) {
    if (Array.isArray(a)) flat.push(...a);
    else flat.push(a);
  }
  if (flat.length === 1 && flat[0] && typeof flat[0] === 'object' && !(flat[0] instanceof Uint8Array)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(flat[0] as Record<string, unknown>)) {
      const val = normValue(v);
      out['@' + k] = val; out[':' + k] = val; out['$' + k] = val;
    }
    return out;
  }
  return flat.map(normValue);
}

let txDepth = 0;
let pending: Op[] = [];
function record(op: Op) {
  if (!g.__dbLogging) return;
  if (txDepth > 0) pending.push(op);
  else g.__onDbWrite?.([op]);
}

class Statement {
  constructor(private owner: Database, private sql: string) {}
  private bindRaw(args: unknown[]) {
    const params = normParams(args);
    // sql.js rejects named keys that the statement does not use, so keep only the ones it mentions.
    if (params && !Array.isArray(params)) {
      for (const k of Object.keys(params)) if (!this.sql.includes(k)) delete params[k];
    }
    return params;
  }
  all(...args: unknown[]) {
    const st = this.owner.raw.prepare(this.sql);
    try {
      st.bind(this.bindRaw(args));
      const rows: any[] = [];
      while (st.step()) rows.push(st.getAsObject());
      return rows;
    } finally { st.free(); }
  }
  get(...args: unknown[]) { return this.all(...args)[0]; }
  run(...args: unknown[]) {
    const params = this.bindRaw(args);
    const st = this.owner.raw.prepare(this.sql);
    try { st.bind(params); while (st.step()) { /* drain */ } } finally { st.free(); }
    const changes = this.owner.raw.getRowsModified();
    const lastInsertRowid = (this.owner.raw.exec('SELECT last_insert_rowid()')[0]?.values[0][0] as number) ?? 0;
    record({ sql: this.sql, params });
    return { changes, lastInsertRowid };
  }
  pluck() { return this; }
}

export default class Database {
  raw: any;
  constructor(_path?: string) {
    if (!g.__sqljsDb) throw new Error('Database not loaded yet');
    this.raw = g.__sqljsDb;
  }
  prepare(sql: string) { return new Statement(this, sql); }
  exec(sql: string) { this.raw.exec(sql); record({ sql, params: null }); return this; }
  pragma(sql: string) {
    if (/journal_mode/i.test(sql)) return [];
    try { return this.raw.exec('PRAGMA ' + sql); } catch { return []; }
  }
  transaction<F extends (...a: any[]) => any>(fn: F): F {
    const self = this;
    return function (this: unknown, ...args: any[]) {
      const outer = txDepth === 0;
      const sp = 'sp' + txDepth;
      self.raw.exec(outer ? 'BEGIN' : `SAVEPOINT ${sp}`);
      txDepth++;
      const mark = pending.length;
      try {
        const out = fn.apply(this, args);
        txDepth--;
        self.raw.exec(outer ? 'COMMIT' : `RELEASE ${sp}`);
        if (outer) { const ops = pending; pending = []; if (ops.length && g.__dbLogging) g.__onDbWrite?.(ops); }
        return out;
      } catch (e) {
        txDepth--;
        self.raw.exec(outer ? 'ROLLBACK' : `ROLLBACK TO ${sp}`);
        pending.length = mark;
        if (outer) pending = [];
        throw e;
      }
    } as F;
  }
  close() {}
}
