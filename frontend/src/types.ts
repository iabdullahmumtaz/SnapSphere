export interface User {
  id: string;
  username: string;
  name: string;
  avatar?: string;
  bio?: string;
}

export interface PostUser {
  username: string;
  name?: string;
  avatar?: string;
}

export interface Comment {
  _id: string;
  user?: PostUser;
  text: string;
}

export interface Post {
  _id: string;
  user?: PostUser;
  caption?: string;
  imageUrl: string;
  likes?: string[];
  comments?: Comment[];
  _liked?: boolean;
  _likeCount?: number;
}

export interface StoryItem {
  _id: string;
  imageUrl: string;
}

export interface StoryGroup {
  user: PostUser & { _id: string };
  items: StoryItem[];
}
