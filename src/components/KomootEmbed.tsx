import { toKomootEmbedSrc } from "@/helpers/komootHelper";
import { Box, chakra } from "@chakra-ui/react";

const Iframe = chakra("iframe");

export interface KomootEmbedFields {
  title?: string;
  url?: string;
  height?: number;
}

export default function KomootEmbed({ title, url, height }: KomootEmbedFields) {
  const src = url ? toKomootEmbedSrc(url) : null;
  if (!src) {
    console.warn(
      "Komoot Embed: ссылка не распознана или ведёт не на komoot.com:",
      url,
    );
    return null;
  }

  const frameHeight = Math.min(Math.max(height ?? 700, 300), 1200);

  return (
    <Box as="figure" m={0}>
      <Iframe
        src={src}
        title={title || "Маршрут на komoot"}
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        w="full"
        border="0"
        borderRadius="sm"
        bg="line"
        style={{ height: frameHeight }}
      />
    </Box>
  );
}
