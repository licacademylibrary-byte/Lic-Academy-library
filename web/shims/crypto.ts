// Browser stand-in for the parts of node:crypto the app's server uses.
import { Buffer } from 'buffer';
import { hmac } from '@noble/hashes/hmac';
import { sha256 } from '@noble/hashes/sha256';
import { scrypt } from '@noble/hashes/scrypt';

function toBytes(v: any): Uint8Array {
  if (typeof v === 'string') return new TextEncoder().encode(v);
  return v instanceof Uint8Array ? v : new Uint8Array(v);
}
function digestOut(bytes: Uint8Array, enc?: string): any {
  const b = Buffer.from(bytes);
  return enc ? b.toString(enc as BufferEncoding) : b;
}
class Hasher {
  private parts: Uint8Array[] = [];
  constructor(private key: Uint8Array | null) {}
  update(v: any) { this.parts.push(toBytes(v)); return this; }
  digest(enc?: string) {
    const all = Buffer.concat(this.parts.map((p) => Buffer.from(p)));
    return digestOut(this.key ? hmac(sha256, this.key, all) : sha256(all), enc);
  }
}
export function createHmac(_alg: string, key: any) { return new Hasher(toBytes(key)); }
export function createHash(_alg: string) { return new Hasher(null); }
export function scryptSync(password: any, salt: any, keylen: number) {
  return Buffer.from(scrypt(toBytes(password), toBytes(salt), { N: 16384, r: 8, p: 1, dkLen: keylen }));
}
export function randomBytes(n: number) { const a = new Uint8Array(n); globalThis.crypto.getRandomValues(a); return Buffer.from(a); }
export function randomInt(a: number, b?: number) {
  const [min, max] = b === undefined ? [0, a] : [a, b];
  const r = new Uint32Array(1); globalThis.crypto.getRandomValues(r);
  return min + (r[0] % (max - min));
}
export function randomUUID() { return globalThis.crypto.randomUUID(); }
export function timingSafeEqual(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) throw new RangeError('Input buffers must have the same byte length');
  let d = 0; for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i]; return d === 0;
}
export default { createHmac, createHash, scryptSync, randomBytes, randomInt, randomUUID, timingSafeEqual };
