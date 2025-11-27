import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { Request, Response, NextFunction } from 'express';

export function validateDTO(dtoClass: any) {
  return async (req: Request, res: Response, next: NextFunction) => {
    const obj = plainToInstance(dtoClass, req.body);
    const errors = await validate(obj as any, { whitelist: true, forbidNonWhitelisted: false });
    if (errors.length > 0) {
      return res.status(400).json({ message: 'validation failed', errors });
    }
    req.body = obj;
    next();
  };
}
