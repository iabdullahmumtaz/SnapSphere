import mongoose, { HydratedDocument, Model, Schema, Types } from 'mongoose';

export interface IComment {
  user: Types.ObjectId;
  text: string;
}

export interface IPost {
  user: Types.ObjectId;
  caption: string;
  imageUrl: string;
  likes: Types.ObjectId[];
  comments: IComment[];
}

export type IPostDocument = HydratedDocument<IPost>;
export type PostModel = Model<IPost>;

const commentSchema = new Schema<IComment>(
  { user: { type: Schema.Types.ObjectId, ref: 'User', required: true }, text: { type: String, required: true } },
  { timestamps: true }
);

const postSchema = new Schema<IPost>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    caption: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    comments: [commentSchema],
  },
  { timestamps: true }
);

export default mongoose.model<IPost, PostModel>('Post', postSchema);
