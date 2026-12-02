const KOMOOT_HOSTS = new Set(["www.komoot.com", "komoot.com"]);

/**
 * Принимает то, что редактор вставил в Contentful, и возвращает безопасный src для iframe.
 * Подходит: src из embed-кода komoot (…/tour/123/embed?…) или обычная ссылка на маршрут
 * (…/tour/123 или …/tour/123?share_token=…). Всё остальное отклоняется, поэтому из Contentful
 * нельзя подставить в iframe произвольный сайт.
 */
export function toKomootEmbedSrc(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw.trim().replaceAll("&amp;", "&"));
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !KOMOOT_HOSTS.has(url.hostname)) return null;

  // Уже embed-ссылка (скопирована из iframe-кода): оставляем путь и параметры как есть
  if (/\/embed\/?$/.test(url.pathname)) return url.toString();

  // Обычная ссылка на маршрут: собираем embed-ссылку сами
  const match = url.pathname.match(/^\/(?:[a-z]{2}-[a-z]{2}\/)?tour\/(\d+)/);
  if (!match) return null;

  const embed = new URL(`https://www.komoot.com/tour/${match[1]}/embed`);
  const token = url.searchParams.get("share_token");
  if (token) embed.searchParams.set("share_token", token);
  embed.searchParams.set("profile", "1");
  return embed.toString();
}
