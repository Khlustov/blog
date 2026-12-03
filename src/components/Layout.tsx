import { Box, Container, Separator } from "@chakra-ui/react";
import { Outlet, ScrollRestoration, useNavigation } from "react-router";
import { Meta } from "@/ui";
import { Header } from "./Header";
import { useState } from "react";
import { ContactsModal } from "@/modals/ContactsModal";

export default function Layout() {
  const [contactsModalOpened, setContactsModalOpened] = useState(false);
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <Container maxW="64rem" px={{ base: 5, md: 8 }} minH="100vh">
      <ContactsModal
        contactsModalOpened={contactsModalOpened}
        setContactsModalOpened={setContactsModalOpened}
      />
      <Header openContactsModal={() => setContactsModalOpened(true)} />
      <Box
        as="main"
        pb={16}
        opacity={isLoading ? 0.5 : 1}
        transition="opacity 0.15s"
        aria-busy={isLoading}
      >
        <Outlet />
      </Box>

      <Box as="footer" py={12}>
        <Separator borderColor="line" mb={6} />
        <Meta>© {new Date().getFullYear()} Alexander Khlustov</Meta>
      </Box>

      <ScrollRestoration />
    </Container>
  );
}
