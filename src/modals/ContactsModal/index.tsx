import { CloseButton, Dialog, Portal } from "@chakra-ui/react";
import type { Dispatch, FC, SetStateAction } from "react";
import { ContactsBlock } from "./components/ContactsBlock";

interface ContactsModalProps {
  contactsModalOpened: boolean;
  setContactsModalOpened: Dispatch<SetStateAction<boolean>>;
}

export const ContactsModal: FC<ContactsModalProps> = ({
  contactsModalOpened,
  setContactsModalOpened,
}) => {
  return (
    <Dialog.Root
      open={contactsModalOpened}
      onOpenChange={(event) => setContactsModalOpened(event.open)}
      placement="bottom"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content width="90vw" maxWidth="400px">
            <Dialog.Header>
              <Dialog.Title>Я на связи</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <ContactsBlock
                handleContactsModal={() => setContactsModalOpened(false)}
              />
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
