import { Box, Container, Flex, Link, Separator } from "@chakra-ui/react";
import { Outlet, ScrollRestoration, useNavigation } from "react-router";
import { CONTACT_EMAIL, SITE_NAME } from "../config";
import { Meta, RLink } from "@/ui";

export default function Layout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <Container maxW="64rem" px={{ base: 5, md: 8 }} minH="100vh">
      <Flex
        as="header"
        justify="space-between"
        align="center"
        py={{ base: 6, md: 10 }}
      >
        <RLink
          to="/"
          fontFamily="ui"
          fontWeight="600"
          color="ink"
          _hover={{ color: "accent" }}
        >
          {SITE_NAME}
        </RLink>
        <Link
          href={`mailto:${CONTACT_EMAIL}`}
          display="inline-flex"
          alignItems="center"
          h={9}
          px={4}
          borderRadius="lg"
          bg="accent"
          color="white"
          fontFamily="ui"
          fontSize="sm"
          fontWeight="600"
          textDecoration="none"
          transition="background 0.15s"
          _hover={{ bg: "accentHover", textDecoration: "none" }}
        >
          Написать мне
        </Link>
      </Flex>

      <Box
        as="main"
        pb={16}
        opacity={isLoading ? 0.5 : 1}
        transition="opacity 0.15s"
        aria-busy={isLoading}
      >
        <Outlet />
      </Box>

      <Box as="footer" py={12}>
        <Separator borderColor="line" mb={6} />
        <Meta>
          © {new Date().getFullYear()} {SITE_NAME}
        </Meta>
      </Box>

      <ScrollRestoration />
    </Container>
  );
}
