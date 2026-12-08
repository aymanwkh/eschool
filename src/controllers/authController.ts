import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import { db } from '../config/database';

interface UserRow {
  id: number;
  username: string;
  password: string;
}

export const renderLogin = (req: Request, res: Response): void => {
  res.render('auth/login', { title: 'Sign In' });
};

export const renderDashboard = (req: Request, res: Response): void => {
  res.render('dashboard/index', {
    title: 'Dashboard',
    username: req.session.username,
  });
};

export const handleLogin = (req: Request, res: Response): void => {
  const { username, password } = req.body as { username?: string; password?: string };

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  db.get<UserRow>(
    `SELECT * FROM users WHERE username = ?`,
    [username],
    async (err, user) => {
      if (err) {
        res.status(500).json({ error: 'Internal server error' });
        return;
      }
      if (!user) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        res.status(401).json({ error: 'Invalid credentials' });
        return;
      }

      req.session.userId = user.id;
      req.session.username = user.username;
      res.json({ success: true });
    }
  );
};

export const handleLogout = (req: Request, res: Response): void => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};
