import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    body: {
      bg: "canvas",
      color: "ink",
      fontFamily: "body",
      lineHeight: "1.75",
    },
    "::selection": { bg: "chipHover" },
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
    },
    semanticTokens: {
      colors: {
        canvas: { value: { base: "#faf8f2", _dark: "#1b1713" } },
        ink: { value: { base: "#2f2d2a", _dark: "#f1eee6" } },
        mute: { value: { base: "#70675a", _dark: "#a59c8d" } },
        line: { value: { base: "#e4e0d4", _dark: "#332e27" } },
        accent: { value: { base: "#557a12", _dark: "#9bcb3e" } },
        accentHover: { value: { base: "#4a6b0f", _dark: "#b0da5c" } },
        onAccent: { value: { base: "#ffffff", _dark: "#1b1713" } },
        chip: { value: { base: "#e6eac0", _dark: "#2d3320" } },
        chipHover: { value: { base: "#dae1a8", _dark: "#3a4228" } },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);
