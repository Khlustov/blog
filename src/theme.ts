import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    body: {
      bg: "canvas",
      color: "ink",
      fontFamily: "body",
      lineHeight: "1.75",
    },
    "::selection": { bg: "#dde8b8" },
    "a:focus-visible": {
      outline: "2px solid",
      outlineColor: "accent",
      outlineOffset: "3px",
      borderRadius: "2px",
    },
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Literata', Georgia, serif" },
        body: { value: "'Literata', Georgia, serif" },
        ui: { value: "'Inter', system-ui, sans-serif" },
      },
      colors: {
        canvas: { value: "#faf8f2" },
        ink: { value: "#2f2d2a" },
        mute: { value: "#70675a" },
        line: { value: "#e4e0d4" },
        accent: { value: "#557a12" },
        accentHover: { value: "#4a6b0f" },
        chip: { value: "#e6eac0" },
        chipHover: { value: "#dae1a8" },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
