import {
  createClient,
  type Asset,
  type Entry,
  type EntryFieldTypes,
  type EntrySkeletonType,
} from "contentful";
import type {
  Block,
  Document,
  Inline,
  Text,
} from "@contentful/rich-text-types";
import { HERO_FALLBACK_TITLE } from "./config";
import type { Hero, ImageRef, Post } from "./types";
import { PLACEHOLDER_IMAGE } from "./helpers/placeholder";

/**
 * Модель «Blog Post». Required в Contentful: title, slug, body.
 * categories: поле типа Short text, list.
 * coverImage: поле типа Media (one file).
 */
type BlogPostSkeleton = EntrySkeletonType<
  {
    title: EntryFieldTypes.Symbol;
    slug: EntryFieldTypes.Symbol;
    excerpt?: EntryFieldTypes.Text;
    publishDate?: EntryFieldTypes.Date;
    categories?: EntryFieldTypes.Array<EntryFieldTypes.Symbol>;
    coverImage?: EntryFieldTypes.AssetLink;
    body: EntryFieldTypes.RichText;
  },
  "blogPost"
>;

/** Модель «Site Settings» (одна запись): картинка и заголовок hero-секции. */
type SiteSettingsSkeleton = EntrySkeletonType<
  {
    heroImage?: EntryFieldTypes.AssetLink;
    heroTitle?: EntryFieldTypes.Symbol;
  },
  "siteSettings"
>;

type Modifiers = "WITHOUT_UNRESOLVABLE_LINKS";
type BlogPostEntry = Entry<BlogPostSkeleton, Modifiers, string>;
type CfAsset = Asset<Modifiers, string>;

const WORDS_PER_MINUTE = 180;

// Клиент создаётся лениво: ошибка конфигурации попадёт в loader и покажется в ErrorPage
let client: ReturnType<typeof createClient> | undefined;

function getClient() {
  if (!client) {
    const {
      VITE_CONTENTFUL_SPACE_ID: space,
      VITE_CONTENTFUL_ACCESS_TOKEN: accessToken,
      VITE_CONTENTFUL_ENVIRONMENT: environment,
    } = import.meta.env;

    if (!space || !accessToken) {
      throw new Error(
        "Не заданы VITE_CONTENTFUL_SPACE_ID и VITE_CONTENTFUL_ACCESS_TOKEN",
      );
    }
    client = createClient({
      space,
      accessToken,
      environment: environment || "master",
    });
  }
  // Неразрешённые ссылки (удалённые или неопубликованные картинки) становятся undefined
  return client.withoutUnresolvableLinks;
}

type RichTextNode = Document | Block | Inline | Text;

function countWords(node: RichTextNode): number {
  if ("value" in node) {
    return node.value.trim().split(/\s+/).filter(Boolean).length;
  }
  return node.content.reduce(
    (sum: number, child) => sum + countWords(child),
    0,
  );
}

function toImage(asset: CfAsset | undefined): ImageRef | undefined {
  const file = asset?.fields.file;
  if (!asset || !file) return undefined;
  return {
    src: `https:${file.url}`,
    alt: asset.fields.description || asset.fields.title || "",
    width: file.details.image?.width,
    height: file.details.image?.height,
  };
}

function toPost(entry: BlogPostEntry): Post {
  const { title, slug, excerpt, publishDate, categories, coverImage, body } =
    entry.fields;
  return {
    id: entry.sys.id,
    title,
    slug,
    excerpt,
    categories: categories ?? [],
    cover: toImage(coverImage),
    date: publishDate ?? entry.sys.createdAt,
    readTime: Math.max(1, Math.round(countWords(body) / WORDS_PER_MINUTE)),
    body,
  };
}

export async function getPosts(): Promise<Post[]> {
  const res = await getClient().getEntries<BlogPostSkeleton>({
    content_type: "blogPost",
    order: ["-fields.publishDate"],
  });
  return res.items.map(toPost);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const res = await getClient().getEntries<BlogPostSkeleton>({
    content_type: "blogPost",
    "fields.slug": slug,
    limit: 1,
  });
  const entry = res.items[0];
  return entry ? toPost(entry) : null;
}

export async function getHero(): Promise<Hero> {
  const fallback: Hero = {
    image: PLACEHOLDER_IMAGE,
    title: HERO_FALLBACK_TITLE,
  };
  try {
    const res = await getClient().getEntries<SiteSettingsSkeleton>({
      content_type: "siteSettings",
      limit: 1,
    });
    const settings = res.items[0]?.fields;
    return {
      image: toImage(settings?.heroImage) ?? fallback.image,
      title: settings?.heroTitle || fallback.title,
    };
  } catch {
    return fallback;
  }
}
