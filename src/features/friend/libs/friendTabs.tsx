import { FriendAll } from "../ui/friendAll";
import { FriendOnline } from "../ui/friendOnline";
import { FriendSearch } from "../ui/friendSearch";

export const friendTabs = [
  {
    id: "1",
    title: "В сети",
    component: <FriendOnline />,
  },
  {
    id: "2",
    title: "Все",
    component: <FriendAll />,
  },
  {
    id: "3",
    title: "Добавить в друзья",
    component: <FriendSearch />,
  },
];
