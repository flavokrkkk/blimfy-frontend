import { FC, PropsWithChildren } from "react";
import { Spoiler } from "spoiled";

export const TextSpoiler: FC<PropsWithChildren> = ({ children }) => {
  return <Spoiler>{children}</Spoiler>;
};
