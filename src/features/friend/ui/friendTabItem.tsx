import { FC } from "react";
import { friendTabs } from "../libs/friendTabs";
import { cn } from "@/shared";

interface IFriendTabItem {
  tab: (typeof friendTabs)[0];
  isActive: boolean;
  handleActiveTab: (event: React.MouseEvent<HTMLButtonElement>) => void;
}
export const FriendTabItem: FC<IFriendTabItem> = ({
  tab,
  isActive,
  handleActiveTab,
}) => {
  const isAddFriendTab = tab.id === "3";

  const buttonClasses = cn(
    "text-sm px-2.5 py-[5px] rounded-lg transition-all duration-200 ease-in-out",
    {
      "hover:scale-[1.03]": !isActive,
      "scale-[1.05]": isActive && !isAddFriendTab,
      "bg-indigo-500 hover:bg-indigo-600": isAddFriendTab && !isActive,
      "bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20":
        isAddFriendTab && isActive,

      "bg-gray-mode-600": !isAddFriendTab && isActive,
      "hover:bg-gray-mode-200": !isAddFriendTab && !isActive,
    }
  );

  return (
    <button
      value={tab.id}
      onClick={handleActiveTab}
      className={buttonClasses}
      aria-current={isActive ? "page" : undefined}
    >
      {tab.title}
    </button>
  );
};
