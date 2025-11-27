import { Request, Response, NextFunction } from 'express';
import { AuthRequest } from './auth';

// allowedRoles can be a string or array of strings
export function allowRoles(allowedRoles: string | string[]) {
  const roles = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) return res.status(401).json({ message: 'unauthorized' });
    if (!roles.includes(user.role)) return res.status(403).json({ message: 'forbidden' });
    next();
  };
}
