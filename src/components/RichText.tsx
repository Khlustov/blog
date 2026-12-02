import {
  documentToReactComponents,
  type Options,
} from "@contentful/rich-text-react-renderer";
import {
  BLOCKS,
  INLINES,
  MARKS,
  type Document,
} from "@contentful/rich-text-types";
import {
  Box,
  Heading,
  Image,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import KomootEmbed, { type KomootEmbedFields } from "./KomootEmbed";

interface EmbeddedEntry {
  sys?: { contentType?: { sys?: { id?: string } } };
  fields?: KomootEmbedFields;
}

interface AssetFields {
  title?: string;
  description?: string;
  file?: { url: string; contentType: string };
}

const options: Options = {
  renderMark: {
    [MARKS.BOLD]: (text) => <strong>{text}</strong>,
    [MARKS.ITALIC]: (text) => <em>{text}</em>,
    [MARKS.CODE]: (text) => (
      <Box
        as="code"
        bg="line"
        px="1.5"
        py="0.5"
        borderRadius="sm"
        fontSize="0.9em"
      >
        {text}
      </Box>
    ),
  },
  renderNode: {
    [BLOCKS.PARAGRAPH]: (_node, children) => <Text>{children}</Text>,
    [BLOCKS.HEADING_2]: (_node, children) => (
      <Heading
        as="h2"
        fontSize={{ base: "xl", md: "2xl" }}
        fontWeight="600"
        lineHeight="1.3"
        mt={4}
      >
        {children}
      </Heading>
    ),
    [BLOCKS.HEADING_3]: (_node, children) => (
      <Heading
        as="h3"
        fontSize={{ base: "lg", md: "xl" }}
        fontWeight="600"
        lineHeight="1.3"
        mt={2}
      >
        {children}
      </Heading>
    ),
    [BLOCKS.UL_LIST]: (_node, children) => (
      <Box
        as="ul"
        ps={6}
        listStyleType="disc"
        display="flex"
        flexDirection="column"
        gap={2}
      >
        {children}
      </Box>
    ),
    [BLOCKS.OL_LIST]: (_node, children) => (
      <Box
        as="ol"
        ps={6}
        listStyleType="decimal"
        display="flex"
        flexDirection="column"
        gap={2}
      >
        {children}
      </Box>
    ),
    [BLOCKS.LIST_ITEM]: (_node, children) => <li>{children}</li>,
    [BLOCKS.QUOTE]: (_node, children) => (
      <Box
        as="blockquote"
        borderStartWidth="2px"
        borderColor="line"
        ps={5}
        color="mute"
        fontStyle="italic"
      >
        {children}
      </Box>
    ),
    [BLOCKS.HR]: () => <Separator borderColor="line" my={2} />,
    [BLOCKS.EMBEDDED_ASSET]: (node) => {
      const fields = node.data.target?.fields as AssetFields | undefined;
      if (!fields?.file?.contentType.startsWith("image/")) return null;
      return (
        <Image
          src={`https:${fields.file.url}`}
          alt={fields.description || fields.title || ""}
          loading="lazy"
          w="full"
          borderRadius="2px"
        />
      );
    },
    [BLOCKS.EMBEDDED_ENTRY]: (node) => {
      const entry = node.data.target as EmbeddedEntry | undefined;
      if (entry?.sys?.contentType?.sys?.id !== "komootEmbed") return null;
      return <KomootEmbed {...entry.fields} />;
    },
    [INLINES.HYPERLINK]: (node, children) => (
      <Link
        href={node.data.uri as string}
        target="_blank"
        rel="noopener noreferrer"
        color="accent"
        textDecoration="underline"
        textUnderlineOffset="3px"
      >
        {children}
      </Link>
    ),
  },
};

export default function RichText({ document }: { document: Document }) {
  return <Stack gap={6}>{documentToReactComponents(document, options)}</Stack>;
}
