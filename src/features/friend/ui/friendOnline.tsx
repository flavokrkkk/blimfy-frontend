import { mockFriends } from "@/shared/libs/utils/mockFriends";
import { SearchInput } from "@/shared/ui/searchInput";
import { useState } from "react";
import { FriendList } from "./friendList";

export const FriendOnline = () => {
  const [hoveredId, setHoveredId] = useState<null | string>(null);
  const onlineCount = mockFriends.length;

  return (
    <div className="w-full h-full p-3 py-4 px-5 flex flex-col space-y-5">
      <div className="px-1.5">
        <SearchInput placeholder="Поиск" />
      </div>
      <section className="space-y-3">
        <div className="px-2.5">
          <h2 className="text-sm font-semibold text-zinc-300">
            В сети - {onlineCount}
          </h2>
        </div>
        <FriendList
          friends={mockFriends}
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
        />
      </section>
    </div>
  );
};
