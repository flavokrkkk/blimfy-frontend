import { FC } from "react";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { IMember } from "@/entities/server/types/types";

interface IServerMemberCard {
  member: IMember;
}
export const ServerMemberCard: FC<IServerMemberCard> = ({ member }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
        <UserAvatar
          src={member.user.avatar}
          fallbackName={member.nick || member.user.username}
        />
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-medium">{member.user.username}</span>
        {member.nick && (
          <span className="text-xs text-gray-500">{member.nick}</span>
        )}
      </div>
    </div>
  );
};
