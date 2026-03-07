import express, { type Request, type Response } from 'express';
import Story from '../models/Story.js';
import { auth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();
const HOURS_24 = 24 * 60 * 60 * 1000;

router.get('/', auth, async (_req: Request, res: Response) => {
  const stories = await Story.find({ expiresAt: { $gt: new Date() } })
    .populate('user', 'username name avatar')
    .sort({ createdAt: -1 });
  const grouped: Record<string, { user: unknown; items: unknown[] }> = {};
  for (const s of stories) {
    const key = String(s.user._id);
    if (!grouped[key]) grouped[key] = { user: s.user, items: [] };
    grouped[key].items.push(s);
  }
  res.json(Object.values(grouped));
});

router.post('/', auth, upload.single('image'), async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'Image required' });
    return;
  }
  const story = await Story.create({
    user: req.user!._id,
    imageUrl: `/uploads/${req.file.filename}`,
    expiresAt: new Date(Date.now() + HOURS_24),
  });
  const populated = await story.populate('user', 'username name avatar');
  res.status(201).json(populated);
});

export default router;
