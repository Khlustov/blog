import { useEffect } from "react";
import { Box, Heading } from "@chakra-ui/react";
import { SITE_NAME } from "../config";
import { BackLink, PostMeta } from "@/ui";
import type { postLoader } from "@/helpers/loaders";
import { useLoaderResult } from "@/helpers/useLoaderResult";
import RichText from "@/components/RichText";

export default function Post() {
  const post = useLoaderResult<typeof postLoader>();

  useEffect(() => {
    document.title = `${post.title} — ${SITE_NAME}`;
    return () => {
      document.title = SITE_NAME;
    };
  }, [post.title]);

  return (
    <Box as="article" maxW="40rem" mx="auto">
      <BackLink />
      <Heading
        as="h1"
        fontSize={{ base: "3xl", md: "4xl" }}
        fontWeight="600"
        lineHeight="1.2"
        letterSpacing="-0.015em"
        mt={8}
        mb={3}
      >
        {post.title}
      </Heading>
      <PostMeta post={post} />
      <Box
        mt={{ base: 8, md: 12 }}
        fontSize={{ base: "md", md: "lg" }}
        lineHeight="1.8"
      >
        <RichText document={post.body} />
      </Box>
    </Box>
  );
}
