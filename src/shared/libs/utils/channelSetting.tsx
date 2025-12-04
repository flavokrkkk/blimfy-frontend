import { ChannelSettingProfile } from "@/features/channel/ui/channelSettingProfile";
import { ISettingNavigate } from "./settingNavigateTypes";
import { IChannel } from "@/entities/channel/types/types";
import { IServerDto } from "@/entities/server/types/types";

export const channelSettingNavigate: Array<ISettingNavigate> = [
  {
    id: "1",
    chapter: "Основное",
    subChapter: [
      {
        id: "1",
        title: "Обзор",
        isActive: true,
        component: ({
          channel,
          server,
        }: {
          channel: IChannel;
          server: IServerDto;
        }) => <ChannelSettingProfile channel={channel} server={server} />,
      },
      {
        id: "2",
        title: "Права доступа",
        isActive: false,
        component: () => <div>Права доступа</div>,
      },
      {
        id: "3",
        title: "Приглашения",
        isActive: false,
        component: () => <div>Приглашения</div>,
      },
    ],
  },
];
