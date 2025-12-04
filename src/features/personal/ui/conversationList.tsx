import { mockFriends } from "@/shared/libs/utils/mockFriends";
import { PersonalSection } from "./personalSection";
import { FriendListItem } from "@/features/friend/ui/friendListCard";

export const ConversationList = () => {
  return (
    <div className="mb-2">
      <PersonalSection
        sectionType="add-conversation"
        label="Личные сообщения"
      />
      {/* conversation list */}
      <div className="space-y-0.5">
        {mockFriends.map((friend) => (
          <FriendListItem key={friend.id} friend={friend} mode="default" />
        ))}
      </div>
    </div>
  );
};
