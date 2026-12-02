import { useMemo } from "react";
import { SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { useSearchParams } from "react-router";
import CategoryTabs, { ALL } from "../components/CategoryTabs";
import Hero from "../components/Hero";
import PostCard from "@/components/PostCard";
import type { homeLoader } from "@/helpers/loaders";
import { useLoaderResult } from "@/helpers/useLoaderResult";

export default function Home() {
  const { posts, hero } = useLoaderResult<typeof homeLoader>();

  console.log({ hero });

  const [params, setParams] = useSearchParams();

  const categories = useMemo(
    () =>
      [...new Set(posts.flatMap((p) => p.categories))].sort((a, b) =>
        a.localeCompare(b, "ru"),
      ),
    [posts],
  );

  // Активная категория живёт в URL (?category=React): работает «назад» и ссылкой можно поделиться
  const requested = params.get("category");
  const active = requested && categories.includes(requested) ? requested : ALL;
  const visible =
    active === ALL ? posts : posts.filter((p) => p.categories.includes(active));

  const select = (value: string) =>
    setParams(value === ALL ? {} : { category: value }, {
      replace: true,
      preventScrollReset: true,
    });

  const grid = (
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={10}>
      {visible.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </SimpleGrid>
  );

  return (
    <Stack gap={{ base: 8, md: 10 }}>
      <Hero hero={hero} />
      {posts.length === 0 ? (
        <Text color="mute">
          Записей пока нет. Опубликуйте первую в Contentful.
        </Text>
      ) : categories.length === 0 ? (
        grid
      ) : (
        <CategoryTabs categories={categories} value={active} onChange={select}>
          {grid}
        </CategoryTabs>
      )}
    </Stack>
  );
}
