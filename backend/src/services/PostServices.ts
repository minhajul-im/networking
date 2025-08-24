import { prisma } from "../lib/prisma";
import { PostSchemaType, PostSchemaUpdateType } from "../schemas/post.schema";
import { PostType } from "../types/post.type";

export class PostServices {
  static async create(post: PostSchemaType) {
    const newPost = await prisma.post.create({
      data: post,
      include: { image: { select: { imageUrl: true } } },
    });
    return newPost;
  }

  static async removeImage(id: number) {
    const result = await prisma.post.update({
      where: { id },
      data: { image: { disconnect: true } },
      include: { image: true },
    });
    return result;
  }

  static format(posts: PostType[]) {
    return posts?.map((item: PostType) => ({
      ...item,
      image: item?.image?.imageUrl || null,
    }));
  }

  static async updatePost(id: number, data: PostSchemaUpdateType) {
    const post = await prisma.post.update({
      where: { id },
      data,
      include: { image: { select: { imageUrl: true } } },
    });
    return post;
  }

  static async allPosts() {
    const posts = await prisma.post.findMany({
      include: { image: { select: { imageUrl: true } } },
      orderBy: { updatedAt: "desc" },
    });

    return this.format(posts as PostType[]);
  }
  static async getHomePosts() {
    const posts = await prisma.post.findMany({
      select: {
        id: true,
        author: true,
        title: true,
        description: true,
        createdAt: true,
        updatedAt: true,
        image: {
          select: { imageUrl: true },
        },
      },
      orderBy: { updatedAt: "desc" },
      take: 2,
    });

    return posts.map((post) => ({
      id: post.id,
      author: post.author,
      title: post.title,
      description: post.description,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      image: post.image?.imageUrl || null,
    }));
  }
  static async getAllPosts() {
    const posts = await prisma.post.findMany({
      select: {
        id: true,
        author: true,
        title: true,
        description: true,
        createdAt: true,
        updatedAt: true,
        image: {
          select: { imageUrl: true },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return posts.map((post) => ({
      id: post.id,
      author: post.author,
      title: post.title,
      description: post.description,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      image: post.image?.imageUrl || null,
    }));
  }
  static async getRelatedPosts(id: number) {
    const randomPosts = await prisma.$queryRaw<
      { id: number }[]
    >`SELECT id FROM "Post" WHERE id != ${id} ORDER BY RANDOM() LIMIT 6`;

    const ids = randomPosts.map((p) => p.id);

    const posts = await prisma.post.findMany({
      where: { id: { in: ids } },
      select: {
        id: true,
        author: true,
        title: true,
        description: true,
        createdAt: true,
        updatedAt: true,
        image: { select: { imageUrl: true } },
      },
    });

    return posts?.map((post) => ({
      id: post.id,
      author: post.author,
      title: post.title,
      description: post.description,
      createdAt: post.createdAt,
      updatedAt: post.updatedAt,
      image: post.image?.imageUrl || null,
    }));
  }

  static async findPostById(id: number) {
    const post = await prisma.post.findUnique({
      where: { id },
      include: { image: { select: { imageUrl: true } } },
    });
    return { ...post, image: post?.image?.imageUrl || null };
  }

  static async deletePost(id: number) {
    await prisma.post.delete({ where: { id } });
  }
}
