import express, { type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();
const sign = (u: { _id: unknown }) => jwt.sign({ id: u._id }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' });

router.post('/register', async (req: Request, res: Response) => {
  const { username, name, email, password } = req.body as { username: string; name: string; email: string; password: string };
  if (!username || !name || !email || !password) {
    res.status(400).json({ error: 'All fields required' });
    return;
  }
  if (await User.findOne({ $or: [{ email }, { username: username.toLowerCase() }] })) {
    res.status(400).json({ error: 'Username or email taken' });
    return;
  }
  const user = await User.create({ username: username.toLowerCase(), name, email, password });
  res.status(201).json({
    token: sign(user),
    user: { id: user._id, username: user.username, name: user.name, avatar: user.avatar, bio: user.bio },
  });
});

router.post('/login', async (req: Request, res: Response) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await user.comparePassword(req.body.password))) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }
  res.json({
    token: sign(user),
    user: { id: user._id, username: user.username, name: user.name, avatar: user.avatar, bio: user.bio },
  });
});

router.get('/me', auth, (req: Request, res: Response) => {
  res.json({
    user: { id: req.user!._id, username: req.user!.username, name: req.user!.name, avatar: req.user!.avatar, bio: req.user!.bio },
  });
});

router.get('/:username', async (req: Request, res: Response) => {
  const user = await User.findOne({ username: req.params.username.toLowerCase() }).select('-password');
  if (!user) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  res.json({ user: { id: user._id, username: user.username, name: user.name, avatar: user.avatar, bio: user.bio } });
});

export default router;
