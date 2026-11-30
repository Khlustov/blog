import { Box, Heading, Image, Text } from "@chakra-ui/react";
import { imageSrc, imageSrcSet } from "./image";
import { PLACEHOLDER_IMAGE } from "@/helpers/placeholder";
import type { Post } from "@/types";
import { PostMeta, RLink } from "@/ui";

export default function PostCard({ post }: { post: Post }) {
  const image = post.cover ?? PLACEHOLDER_IMAGE;
  const category = post.categories[0];

  return (
    <Box as="article">
      <RLink
        to={`/posts/${post.slug}`}
        display="block"
        color="ink"
        _hover={{
          "& img": { transform: "scale(1.03)" },
          "& h2": { color: "accent" },
        }}
      >
        <Box
          aspectRatio={16 / 10}
          overflow="hidden"
          borderRadius="sm"
          bg="line"
        >
          <Image
            src={imageSrc(image.src, 640)}
            srcSet={imageSrcSet(image.src, [400, 640, 800])}
            sizes="(min-width: 64rem) 330px, (min-width: 48rem) 50vw, 100vw"
            alt={post.cover ? image.alt : ""}
            loading="lazy"
            w="full"
            h="full"
            objectFit="cover"
            transition="transform 0.4s ease"
          />
        </Box>
        <Box mt={4}>
          {category && (
            <Text fontFamily="ui" fontSize="sm" fontWeight="600" color="accent">
              {category}
            </Text>
          )}
          <Heading
            as="h2"
            fontSize="xl"
            fontWeight="600"
            lineHeight="1.35"
            mt={1}
            transition="color 0.15s"
          >
            {post.title}
          </Heading>
          {post.excerpt && (
            <Text color="mute" mt={2} lineClamp="3">
              {post.excerpt}
            </Text>
          )}
          <Box mt={3}>
            <PostMeta post={post} />
          </Box>
        </Box>
      </RLink>
    </Box>
  );
}
