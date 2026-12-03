import { RLink } from "@/ui";
import { Flex, IconButton } from "@chakra-ui/react";
import { ColorModeButton } from "../ui/color-mode";
import { Logo } from "../svg/Logo";
import { LuMails } from "react-icons/lu";
import type { FC } from "react";

interface HeaderProps {
  openContactsModal: () => void;
}

export const Header: FC<HeaderProps> = ({ openContactsModal }) => {
  return (
    <Flex
      as="header"
      justify="space-between"
      align="center"
      py={{ base: 6, md: 10 }}
    >
      <RLink to="/" fontFamily="ui" fontWeight="600" color="ink">
        <IconButton
          variant="ghost"
          aria-label="Main page"
          size="sm"
          css={{
            _icon: {
              width: "7",
              height: "7",
            },
          }}
        >
          <Logo />
        </IconButton>
      </RLink>
      <Flex justify="center" align="center" gap={2}>
        <ColorModeButton />
        <IconButton
          variant="solid"
          bg="accent"
          aria-label="Main page"
          size="sm"
          css={{
            _icon: {
              width: "5",
              height: "5",
            },
          }}
          onClick={openContactsModal}
        >
          <LuMails />
        </IconButton>
      </Flex>
    </Flex>
  );
};
