import type { LoaderFunctionArgs } from "react-router";
import { getHero, getPostBySlug, getPosts } from "@/contentful";
import type { HomeData, Post } from "@/types";

export const notFound = (): never => {
  throw new Response("Not Found", { status: 404 });
};

export async function homeLoader(): Promise<HomeData> {
  const [posts, hero] = await Promise.all([getPosts(), getHero()]);
  return { posts, hero };
}

export async function postLoader({
  params,
}: LoaderFunctionArgs): Promise<Post> {
  const slug = params.slug;
  if (!slug) return notFound();

  const post = await getPostBySlug(slug);
  return post ?? notFound();
}
