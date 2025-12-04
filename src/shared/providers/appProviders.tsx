import { FC, PropsWithChildren } from "react";
import ModalProvider from "./modalProvider";
import { WidgetProvider } from "./widgetProvider";
import { Toaster } from "sonner";
import { MediaRoomProvider } from "./mediaRoomProvider";

export const AppProviders: FC<PropsWithChildren> = ({ children }) => {
  return (
    <MediaRoomProvider>
      <ModalProvider />
      <WidgetProvider />
      {children}
      <Toaster />
    </MediaRoomProvider>
  );
};
