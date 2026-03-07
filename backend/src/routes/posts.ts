import express, { type Request, type Response } from 'express';
import Post from '../models/Post.js';
import { auth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/feed', auth, async (_req: Request, res: Response) => {
  const posts = await Post.find()
    .populate('user', 'username name avatar')
    .populate('comments.user', 'username name avatar')
    .sort({ createdAt: -1 })
    .limit(50);
  res.json(posts);
});

router.get('/user/:username', async (req: Request, res: Response) => {
  const User = (await import('../models/User.js')).default;
  const user = await User.findOne({ username: req.params.username.toLowerCase() });
  if (!user) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  const posts = await Post.find({ user: user._id }).populate('user', 'username name avatar').sort({ createdAt: -1 });
  res.json(posts);
});

router.post('/', auth, upload.single('image'), async (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'Image required' });
    return;
  }
  const imageUrl = `/uploads/${req.file.filename}`;
  const post = await Post.create({ user: req.user!._id, caption: req.body.caption || '', imageUrl });
  const populated = await post.populate('user', 'username name avatar');
  res.status(201).json(populated);
});

router.post('/:id/like', auth, async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  const idx = post.likes.findIndex((id) => String(id) === String(req.user!._id));
  if (idx >= 0) post.likes.splice(idx, 1);
  else post.likes.push(req.user!._id);
  await post.save();
  res.json({ likes: post.likes.length, liked: post.likes.some((id) => String(id) === String(req.user!._id)) });
});

router.post('/:id/comments', auth, async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.id);
  if (!post) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  post.comments.push({ user: req.user!._id, text: req.body.text });
  await post.save();
  await post.populate('comments.user', 'username name avatar');
  res.json(post.comments[post.comments.length - 1]);
});

export default router;
