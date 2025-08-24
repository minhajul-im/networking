import { prisma } from "../lib/prisma";
import { ImageStoreMultiType, ImageType, VideoType } from "../types/file.type";

export class FileServices {
  /********* IMAGE ACTION */

  static async storeMultiImages(images: ImageStoreMultiType[]) {
    const multiImages = await prisma.image.createMany({ data: images });
    return multiImages;
  }

  static async allImage() {
    const images = await prisma.image.findMany();
    return images;
  }

  static async getImageById(id: number) {
    const image = await prisma.image.findUnique({ where: { id } });
    return image;
  }

  static async productImages(productId: number) {
    const images = await prisma.image.findMany({ where: { productId } });
    const result = images.map((img: ImageType) => img.imageUrl);
    return result;
  }

  static async getFavIcon(favIconConfigId: number) {
    const image = await prisma.image.findMany({ where: { favIconConfigId } });
    const { imageUrl } = { ...image[0] };

    return imageUrl;
  }

  static async removeFavIcon(id: number) {
    await prisma.image.deleteMany({ where: { favIconConfigId: id } });
  }

  static async removeSiteLogo(id: number) {
    await prisma.image.deleteMany({ where: { siteLogoConfigId: id } });
  }

  static async getSiteLogo(siteLogoConfigId: number) {
    const image = await prisma.image.findMany({ where: { siteLogoConfigId } });
    const { imageUrl } = { ...image[0] };

    return imageUrl;
  }

  static async getBanners(configId: number) {
    const images = await prisma.image.findMany({ where: { configId } });
    const result = images.map((item: ImageType) => item.imageUrl);

    return result;
  }

  static async deleteImage(id: number) {
    await prisma.image.delete({ where: { id } });
  }

  /****** VIDEO ACTION ********/
  static async deleteVideo(id: number) {
    await prisma.video.delete({ where: { id } });
  }

  static async storeVideo(video: VideoType) {
    const videoUp = await prisma.video.create({ data: video });
    return videoUp;
  }

  static async getVideoById(id: number) {
    const video = await prisma.video.findUnique({ where: { id } });
    return video;
  }

  static async productVideos() {
    const videos = await prisma.video.findMany({
      where: { productId: { not: null } },
    });
    return videos;
  }

  static async brandVideos() {
    const videos = await prisma.video.findMany({
      where: { brandId: { not: null } },
    });
    return videos;
  }

  static async brandVideo(brandId: number) {
    const video = await prisma.video.findMany({ where: { brandId } });
    return video[0]?.videoUrl ?? null;
  }

  static async productVideo(productId: number) {
    const video = await prisma.video.findMany({ where: { productId } });
    return video[0]?.videoUrl ?? null;
  }

  static async productVideoById(productId: number) {
    const video = await prisma.video.findMany({ where: { productId } });

    return video[0]?.videoUrl ?? null;
  }

  static async allVideo() {
    const videos = await prisma.video.findMany();
    return videos;
  }
}
