export interface PostType {
  id: number;
  title: string;
  content: string;
  author: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
  image?: { imageUrl: string } | null;
}
