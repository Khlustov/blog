import type { Document } from "@contentful/rich-text-types";

export interface ImageRef {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

/** Запись блога в том виде, в котором с ней работает UI */
export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  categories: string[];
  cover?: ImageRef;
  /** ISO-строка */
  date: string;
  /** минуты */
  readTime: number;
  body: Document;
}

export interface Hero {
  image: ImageRef;
  title: string;
}

export interface HomeData {
  posts: Post[];
  hero: Hero;
}
