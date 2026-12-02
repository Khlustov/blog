import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider } from "@chakra-ui/react";
import { RouterProvider } from "react-router/dom";
import { system } from "./theme";
import { router } from "./router";
import { ColorModeProvider } from "./components/ui/color-mode";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Элемент #root не найден в index.html");

createRoot(rootElement).render(
  <StrictMode>
    <ChakraProvider value={system}>
      <ColorModeProvider>
        <RouterProvider router={router} />
      </ColorModeProvider>
    </ChakraProvider>
  </StrictMode>,
);
