import type { ReactNode } from "react";
import {
  Button,
  Container,
  Link,
  Text,
  type LinkProps,
} from "@chakra-ui/react";
import { Link as RouterLink } from "react-router";
import type { Post } from "./types";
import { IoArrowBack } from "react-icons/io5";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

type RLinkProps = Omit<LinkProps, "asChild" | "href"> & { to: string };

export const RLink = ({ to, children, ...props }: RLinkProps) => (
  <Link asChild textDecoration="none" {...props}>
    <RouterLink to={to}>{children}</RouterLink>
  </Link>
);

export const Meta = ({ children }: { children: ReactNode }) => (
  <Text fontFamily="ui" fontSize="sm" color="mute" lineHeight="1.5">
    {children}
  </Text>
);

export const PostMeta = ({
  post,
}: {
  post: Pick<Post, "date" | "readTime">;
}) => (
  <Meta>
    {formatDate(post.date)}, {post.readTime} мин
  </Meta>
);

export const BackLink = () => (
  <RLink to="/">
    <Button variant="outline">
      <IoArrowBack /> Все записи
    </Button>
  </RLink>
);

export const Fallback = () => (
  <Container maxW="64rem" px={{ base: 5, md: 8 }}>
    <Text fontFamily="ui" fontSize="sm" color="mute" py={12}>
      Загрузка…
    </Text>
  </Container>
);
