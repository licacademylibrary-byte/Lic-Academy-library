const multer: any = () => ({
  fields: () => (_req: any, _res: any, next: any) => next(),
  single: () => (_req: any, _res: any, next: any) => next(),
});
multer.memoryStorage = () => ({});
export default multer;
