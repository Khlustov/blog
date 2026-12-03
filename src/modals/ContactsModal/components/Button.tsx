import { RLink } from "@/ui";
import { Button } from "@chakra-ui/react";
import type { ButtonHTMLAttributes, DetailedHTMLProps, FC, JSX } from "react";

interface ContactButtonProps extends DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> {
  icon: JSX.Element;
  title: string;
  link: string;
}

export const ContactButton: FC<ContactButtonProps> = ({
  icon,
  title,
  link,
  ...restProps
}) => {
  return (
    <RLink to={link} width="100%">
      <Button variant="subtle" width="100%" {...restProps}>
        {icon} {title}
      </Button>
    </RLink>
  );
};
