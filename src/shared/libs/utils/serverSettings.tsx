import { IMember, IServerDto } from "@/entities/server/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { ServerSettingInvites } from "@/features/server/ui/serverSettingInvites";
import { ServerSettingMembers } from "@/features/server/ui/serverSettingMembers";
import { ServerSettingProfile } from "@/features/server/ui/serverSettingProfile";
import { ISettingNavigate } from "./settingNavigateTypes";

export const serverSettingNavigate: Array<ISettingNavigate> = [
  {
    id: "1",
    chapter: "Основное",
    subChapter: [
      {
        id: "1",
        title: "Профиль сервера",
        isActive: true,
        component: ({ server }: { server: IServerDto }) => (
          <ServerSettingProfile server={server} />
        ),
      },
      {
        id: "2",
        title: "Вовлеченность",
        isActive: false,
        component: () => <div>Вовлеченность</div>,
      },
    ],
  },
  {
    id: "2",
    chapter: "Люди",
    subChapter: [
      {
        id: "1",
        title: "Участники",
        isActive: false,
        component: ({
          server,
          members,
          currentUser,
        }: {
          server: IServerDto;
          members?: Array<IMember>;
          currentUser: ICurrentUser;
        }) => (
          <ServerSettingMembers
            members={members}
            server={server}
            currentUser={currentUser}
          />
        ),
      },
      {
        id: "2",
        title: "Роли",
        isActive: false,
        component: () => <div>Роли</div>,
      },
      {
        id: "3",
        title: "Приглашения",
        isActive: false,
        component: ({
          server,
          members,
          currentUser,
        }: {
          server: IServerDto;
          members?: Array<IMember>;
          currentUser: ICurrentUser;
        }) => (
          <ServerSettingInvites
            server={server}
            members={members}
            currentUser={currentUser}
          />
        ),
      },
    ],
  },
  {
    id: "3",
    chapter: "Модерация",
    subChapter: [
      {
        id: "1",
        title: "Настройка безопасности",
        isActive: false,
        component: () => <div>Настройка безопасности</div>,
      },
    ],
  },
];
