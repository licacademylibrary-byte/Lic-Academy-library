// Stand-in for Node-only modules when the app's server runs inside the browser.
const fail = (name: string) => () => { throw new Error(`${name} is not available in the web version`); };
const fsShim = {
  existsSync: () => false,
  mkdirSync: () => undefined,
  readFileSync: fail('Reading files'),
  writeFileSync: fail('Saving files'),
  unlinkSync: () => undefined,
  readdirSync: () => [],
  cpSync: () => undefined,
};
export default fsShim;
export const existsSync = fsShim.existsSync, mkdirSync = fsShim.mkdirSync, readFileSync = fsShim.readFileSync,
  writeFileSync = fsShim.writeFileSync, unlinkSync = fsShim.unlinkSync, readdirSync = fsShim.readdirSync;
export const createServer = fail('Servers');
export const extractText = fail('PDF import');
export class Workbook { constructor() { throw new Error('Excel files are not available in the web version'); } }
const multer: any = () => ({ fields: () => (_q: any, _s: any, n: any) => n(), single: () => (_q: any, _s: any, n: any) => n() });
multer.memoryStorage = () => ({});
export { multer };
