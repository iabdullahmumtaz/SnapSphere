import mongoose, { HydratedDocument, Model, Schema, Types } from 'mongoose';

export interface IStory {
  user: Types.ObjectId;
  imageUrl: string;
  expiresAt: Date;
}

export type IStoryDocument = HydratedDocument<IStory>;
export type StoryModel = Model<IStory>;

const storySchema = new Schema<IStory>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    imageUrl: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { timestamps: true }
);

storySchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model<IStory, StoryModel>('Story', storySchema);
