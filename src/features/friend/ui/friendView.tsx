import { Dot, MessageCirclePlus, UsersRound } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { friendTabs } from "../libs/friendTabs";
import { FriendTabItem } from "./friendTabItem";
import { FriendSidebar } from "./friendSidebar";

export const FriendView = () => {
  const [activeTabId, setActiveTabId] = useState(friendTabs[0].id);

  const handleActiveTab = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      const values = event.currentTarget.value;
      if (!values) return;
      setActiveTabId(values);
    },
    []
  );

  const activeTab = useMemo(
    () => friendTabs.find((tab) => tab.id === activeTabId),
    [activeTabId]
  );

  return (
    <div className="flex flex-col h-full text-gray-100">
      <div className="text-md font-semibold justify-between px-7 flex items-center text-zinc-300 h-[48px] border-neutral-800 border-b">
        <div className="flex items-center">
          <button className="flex items-center space-x-1.5">
            <UsersRound className="h-5 w-5" />
            <span className="text-sm">Друзья</span>
          </button>
          <Dot className="text-zinc-500" />
          <div className="flex space-x-4">
            {friendTabs.map((tab) => (
              <FriendTabItem
                key={tab.id}
                tab={tab}
                isActive={activeTabId === tab.id}
                handleActiveTab={handleActiveTab}
              />
            ))}
          </div>
        </div>
        <div>
          <MessageCirclePlus className="cursor-pointer" />
        </div>
      </div>
      <div className="flex-1 min-h-0 overflow-hidden flex justify-between">
        <div className="overflow-y-auto w-full">{activeTab?.component}</div>
        <FriendSidebar />
      </div>
    </div>
  );
};
