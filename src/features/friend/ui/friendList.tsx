import { mockFriends } from "@/shared/libs/utils/mockFriends";
import { FriendDivider } from "./friendDivider";
import { FriendListItem } from "./friendListCard";

type FriendList = {
  friends: typeof mockFriends;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
};

export const FriendList = ({
  friends,
  hoveredId,
  setHoveredId,
}: FriendList) => (
  <div className="flex flex-col">
    {friends.map((friend, index) => (
      <div key={friend.id}>
        {index > 0 && (
          <FriendDivider
            visible={
              !(hoveredId === friend.id || hoveredId === friends[index - 1]?.id)
            }
          />
        )}

        <div
          onMouseEnter={() => setHoveredId(friend.id)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <FriendListItem
            friend={friend}
            mode="list"
            userClassName="text-white"
            listClassName="px-2.5 rounded-none py-2.5 hover:bg-gray-mode-600 hover:rounded-lg"
          />
        </div>

        {index < friends.length - 1 && (
          <FriendDivider
            visible={
              !(hoveredId === friend.id || hoveredId === friends[index + 1]?.id)
            }
          />
        )}
      </div>
    ))}
  </div>
);
