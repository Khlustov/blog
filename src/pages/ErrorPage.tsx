import { BackLink } from "@/ui";
import { Heading, Stack, Text } from "@chakra-ui/react";
import { isRouteErrorResponse, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <Stack gap={4} maxW="40rem" mx="auto">
      <Heading as="h1" fontSize="2xl" fontWeight="600">
        {notFound ? "Такой записи нет" : "Не удалось загрузить данные"}
      </Heading>
      <Text color="mute">
        {notFound
          ? "Возможно, ссылка устарела или запись снята с публикации."
          : "Проверьте Space ID и токен в файле .env и попробуйте обновить страницу."}
      </Text>
      <BackLink />
    </Stack>
  );
}
