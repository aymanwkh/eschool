import { Router } from 'express';
import {
  renderLogin,
  renderDashboard,
  handleLogin,
  handleLogout,
} from '../controllers/authController';
import { requireAuth, redirectIfAuthenticated } from '../middleware/authMiddleware';

const router = Router();

router.get('/', (req, res) => {
  res.redirect(req.session.userId ? '/dashboard' : '/login');
});

router.get('/login', redirectIfAuthenticated, renderLogin);
router.get('/dashboard', requireAuth, renderDashboard);

router.post('/api/login', handleLogin);
router.post('/logout', handleLogout);

export default router;
