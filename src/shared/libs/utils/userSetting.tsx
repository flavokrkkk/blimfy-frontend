import { UserAccountSetting } from "@/features/user/ui/userAccountSetting";
import { ISettingNavigate } from "./settingNavigateTypes";
import { ICurrentUser } from "@/entities/user/types";

export const userSettingNavigate: Array<ISettingNavigate> = [
  {
    id: "1",
    chapter: "Настройки пользователя",
    subChapter: [
      {
        id: "1",
        title: "Моя учетная запись",
        isActive: true,
        component: ({ currentUser }: { currentUser: ICurrentUser }) => (
          <UserAccountSetting currentUser={currentUser} />
        ),
      },
      {
        id: "2",
        title: "Профили",
        isActive: false,
        component: () => <div>Профили</div>,
      },
      {
        id: "3",
        title: "Контент и соцсети",
        isActive: false,
        component: () => <div>Контент и соцсети</div>,
      },
      {
        id: "5",
        title: "Семейный центр",
        isActive: false,
        component: () => <div>Семейный центр</div>,
      },
      {
        id: "7",
        title: "Устройства",
        isActive: false,
        component: () => <div>Устройства</div>,
      },
    ],
  },
  {
    id: "2",
    chapter: "Настройки счета",
    subChapter: [
      {
        id: "1",
        title: "Hyper",
        isActive: false,
        component: () => <div>Hyper</div>,
      },
      {
        id: "2",
        title: "Буст сервера",
        isActive: false,
        component: () => <div>Буст сервера</div>,
      },
      {
        id: "3",
        title: "Подписки",
        isActive: false,
        component: () => <div>Подписки</div>,
      },
    ],
  },
  {
    id: "3",
    chapter: "Настройки приложения",
    subChapter: [
      {
        id: "1",
        title: "Внешний вид",
        isActive: false,
        component: () => <div>Внешний вид</div>,
      },
      {
        id: "2",
        title: "Специальные возможности",
        isActive: false,
        component: () => <div>Специальные возможности</div>,
      },
      {
        id: "3",
        title: "Голос видио",
        isActive: false,
        component: () => <div>Голос видио</div>,
      },
      {
        id: "4",
        title: "Чат",
        isActive: false,
        component: () => <div>Чат</div>,
      },
      {
        id: "5",
        title: "Уведомления",
        isActive: false,
        component: () => <div>Уведомления</div>,
      },
      {
        id: "6",
        title: "Горячие клавиши",
        isActive: false,
        component: () => <div>Горячие клавиши</div>,
      },
      {
        id: "9",
        title: "Режим стримера",
        isActive: false,
        component: () => <div>Режим стримера</div>,
      },
      {
        id: "10",
        title: "Расширенные",
        isActive: false,
        component: () => <div>Расширенные</div>,
      },
    ],
  },
  {
    id: "4",
    chapter: "Настройки приложения",
    subChapter: [
      {
        id: "1",
        title: "Внешний вид",
        isActive: false,
        component: () => <div>Внешний вид</div>,
      },
      {
        id: "2",
        title: "Специальные возможности",
        isActive: false,
        component: () => <div>Специальные возможности</div>,
      },
      {
        id: "3",
        title: "Голос видио",
        isActive: false,

        component: () => <div>Голос видио</div>,
      },
      {
        id: "4",
        title: "Чат",
        isActive: false,
        component: () => <div>Чат</div>,
      },
      {
        id: "5",
        title: "Уведомления",
        isActive: false,
        component: () => <div>Уведомления</div>,
      },
      {
        id: "6",
        title: "Горячие клавиши",
        isActive: false,
        component: () => <div>Горячие клавиши</div>,
      },
      {
        id: "7",
        title: "Язык",
        isActive: false,
        component: () => <div>Язык</div>,
      },
      {
        id: "8",
        title: "Настройки Windows",
        isActive: false,
        component: () => <div>Настройки Windows</div>,
      },
      {
        id: "9",
        title: "Режим стримера",
        isActive: false,
        component: () => <div>Режим стримера</div>,
      },
      {
        id: "10",
        title: "Расширенные",
        isActive: false,
        component: () => <div>Расширенные</div>,
      },
    ],
  },
  {
    id: "5",
    chapter: "Настройки активности",
    subChapter: [
      {
        id: "1",
        title: "Конфиденциальность ",
        isActive: false,
        component: () => <div>Конфиденциальность актовности</div>,
      },
      {
        id: "3",
        title: "Игровой оверлей",
        isActive: false,
        component: () => <div>Игровой оверлей</div>,
      },
    ],
  },
];
