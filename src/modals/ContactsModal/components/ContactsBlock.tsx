import { Flex } from "@chakra-ui/react";
import { CONTACTS } from "../config";
import { ContactButton } from "./Button";
import type { FC } from "react";

interface ContactsBlockProps {
  handleContactsModal: () => void;
}

export const ContactsBlock: FC<ContactsBlockProps> = ({
  handleContactsModal,
}) => {
  return (
    <Flex
      direction="column"
      justifyContent="center"
      alignItems="center"
      gap={2}
      width="100%"
      p={2}
    >
      {CONTACTS.map((item) => (
        <ContactButton
          key={item.title}
          icon={item.icon}
          title={item.title}
          link={item.link}
          onClick={handleContactsModal}
        />
      ))}
    </Flex>
  );
};
