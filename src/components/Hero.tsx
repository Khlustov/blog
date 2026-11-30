import { Box, Heading, Image } from "@chakra-ui/react";
import type { Hero as HeroData } from "@/types";
import { imageSrc, imageSrcSet } from "./image";

export default function Hero({ hero }: { hero: HeroData }) {
  const { image, title } = hero;

  return (
    <Box
      position="relative"
      h={{ base: "18rem", md: "28rem" }}
      borderRadius="sm"
      overflow="hidden"
      bg="line"
    >
      <Image
        src={imageSrc(image.src, 1600)}
        srcSet={imageSrcSet(image.src, [800, 1200, 1600, 2000])}
        sizes="(min-width: 64rem) 1024px, 100vw"
        alt={image.alt}
        fetchPriority="high"
        position="absolute"
        inset="0"
        w="full"
        h="full"
        objectFit="cover"
      />
      <Box
        position="absolute"
        inset="0"
        background="linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0) 65%)"
      />
      <Heading
        as="h1"
        position="absolute"
        left={{ base: 5, md: 10 }}
        right={{ base: 5, md: 10 }}
        bottom={{ base: 6, md: 10 }}
        maxW="34rem"
        color="white"
        fontSize={{ base: "3xl", md: "5xl" }}
        fontWeight="500"
        lineHeight="1.15"
        letterSpacing="-0.02em"
      >
        {title}
      </Heading>
    </Box>
  );
}
