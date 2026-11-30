import type { ReactNode } from "react";
import { Tabs } from "@chakra-ui/react";

export const ALL = "__all";

interface CategoryTabsProps {
  categories: string[];
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}

export default function CategoryTabs({ categories, value, onChange, children }: CategoryTabsProps) {
  return (
    <Tabs.Root value={value} onValueChange={(e) => onChange(e.value)} variant="plain">
      <Tabs.List flexWrap="wrap" gap={2} p={0} bg="transparent">
        {[ALL, ...categories].map((category) => (
          <Tabs.Trigger
            key={category}
            value={category}
            h={9}
            px={4}
            borderRadius="lg"
            fontFamily="ui"
            fontSize="sm"
            bg="chip"
            color="ink"
            transition="background 0.15s"
            _hover={{ "&:not([data-selected])": { bg: "chipHover" } }}
            _selected={{ bg: "accent", color: "white" }}
          >
            {category === ALL ? "Все" : category}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      <Tabs.Content value={value} pt={{ base: 8, md: 10 }}>
        {children}
      </Tabs.Content>
    </Tabs.Root>
  );
}
