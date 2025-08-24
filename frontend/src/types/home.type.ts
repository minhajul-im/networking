import { BrandType } from "./brand.type";
import { BlogType } from "./post.type";
import { ProductType } from "./product.type";
import { SampleType } from "./sample.type";

export interface HomeType {
  banners: string[];
  brands: BrandType[];
  products: ProductWithTitleType[];
  samples: SampleType[];
  posts: BlogType[];
}

export interface ProductWithTitleType {
  title: string;
  data: ProductType[];
}
