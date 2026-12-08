import { Request, Response, NextFunction } from 'express';

export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
};

export const redirectIfAuthenticated = (req: Request, res: Response, next: NextFunction): void => {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  next();
};
