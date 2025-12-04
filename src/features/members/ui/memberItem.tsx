import { IMember } from "@/entities/server/types/types";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { cn } from "@/shared";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdownMenu";
import { MemberCard } from "./memberCard";
import { ICurrentUser } from "@/entities/user/types";

interface MemberItemProps {
  member: IMember;
  activeMemberId: string;
  currentUser: ICurrentUser | undefined;
  onSelectMember: (id: string) => void;
}

export const MemberItem = ({
  member,
  activeMemberId,
  currentUser,
  onSelectMember,
}: MemberItemProps) => {
  const handleTriggerClick = () => {
    onSelectMember(member.id);
  };

  return (
    <DropdownMenu onOpenChange={handleTriggerClick}>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex items-center w-full gap-2 px-3 py-1.5 rounded-lg transition-all group duration-150 hover:bg-gray-mode-500 cursor-pointer",
            activeMemberId === member.id && "bg-gray-mode-600"
          )}
        >
          <UserAvatar
            src={member.user.avatar ?? "#"}
            fallbackName={member.nick || member.user.username}
            className="md:w-8 md:h-8"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="text-sm font-medium truncate text-zinc-400 group-hover:text-white">
                {member.nick || member.user.username}
              </p>
            </div>
          </div>
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="start"
        side="right"
        className="p-0 mr-4 rounded-xl"
      >
        <MemberCard member={member} currentUser={currentUser} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
