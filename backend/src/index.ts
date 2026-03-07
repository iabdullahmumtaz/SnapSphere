import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import postRoutes from './routes/posts.js';
import storyRoutes from './routes/stories.js';
import { purgeExpiredStories } from './jobs/stories.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5021' }));
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

app.get('/api/health', (_, res) => res.json({ ok: true, service: 'SnapSphere' }));
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/stories', storyRoutes);

const PORT = process.env.PORT || 6021;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/snapsphere').then(() => {
  app.listen(PORT, () => console.log(`SnapSphere API on :${PORT}`));
  setInterval(purgeExpiredStories, 60 * 60 * 1000);
  purgeExpiredStories();
});
