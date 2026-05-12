import Story from '../models/Story.js';

export async function purgeExpiredStories(): Promise<void> {
  const result = await Story.deleteMany({ expiresAt: { $lte: new Date() } });
  if (result.deletedCount) console.log(`Purged ${result.deletedCount} expired stories`);
}
