import { Router } from 'express';
import * as authService from '../services/authService.js';

const router = Router();

router.post('/signup', async (req, res) => {
  try {
    const result = await authService.signup(req.body);
    res.status(201).json(result);
  } catch (err) {
    if (err.code === 'DUPLICATE') return res.status(409).json({ error: 'This phone number is already registered. Try logging in.' });
    res.status(err.status || 500).json({ error: err.message || 'Signup failed' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const result = await authService.login(req.body);
    res.json(result);
  } catch (err) {
    res.status(err.status || 500).json({ error: err.message || 'Login failed' });
  }
});

export default router;
