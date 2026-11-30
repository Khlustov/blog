const isContentfulImage = (src: string) => src.includes("ctfassets.net");

export function imageSrc(src: string, width: number): string {
  return isContentfulImage(src) ? `${src}?w=${width}&fm=webp&q=80` : src;
}

export function imageSrcSet(src: string, widths: number[]): string | undefined {
  if (!isContentfulImage(src)) return undefined;
  return widths.map((w) => `${imageSrc(src, w)} ${w}w`).join(", ");
}
