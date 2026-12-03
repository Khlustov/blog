import type { JSX } from "react";
import { BiLogoTelegram } from "react-icons/bi";
import { IoLogoYoutube } from "react-icons/io";

type Contact = {
  icon: JSX.Element;
  title: string;
  link: string;
};

export const CONTACTS: Contact[] = [
  {
    icon: <BiLogoTelegram />,
    title: "Написать мне",
    link: "https://t.me/AlexKhlustov",
  },
  {
    icon: <IoLogoYoutube />,
    title: "Смотреть видео",
    link: "https://www.youtube.com/@Houston_Rides",
  },
];
