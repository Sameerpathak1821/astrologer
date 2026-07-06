import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { listUsers } from '../services/userStore.js';

const router = Router();

// Admin-only: full customer list for the dashboard
router.get('/', requireAuth, requireAdmin, async (req, res) => {
  try {
    const customers = await listUsers();
    res.json({ customers });
  } catch {
    res.status(500).json({ error: 'Could not load customers' });
  }
});

export default router;
