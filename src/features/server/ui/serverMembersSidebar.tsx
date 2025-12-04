import { IMember } from "@/entities/server/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { MemberItem } from "@/features/members/ui/memberItem";
import { cn } from "@/shared";
import { Label } from "@/shared/ui/label";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { useCallback, useState } from "react";

interface ServerMembersSidebarProps {
  members: IMember[];
  className: string;
  currentUser: ICurrentUser | undefined;
}

export const ServerMembersSidebar = ({
  currentUser,
  className,
  members,
}: ServerMembersSidebarProps) => {
  const [memberSelectId, setMemberSelectId] = useState("");

  const handleActiveMember = useCallback(
    (id: string) => {
      if (id !== memberSelectId) {
        setMemberSelectId(id);
      } else {
        setMemberSelectId("");
      }
    },
    [memberSelectId]
  );

  return (
    <div
      className={cn(
        " w-64 space-y-1 h-full flex-col border-l border-neutral-800 ",
        className
      )}
    >
      <ScrollArea className="p-2 py-3">
        <div>
          <Label className="text-xs font-medium px-2 text-zinc-400">
            В сети - {members.length}
          </Label>
          <div className="space-y-0.5 pb-2 px-1">
            {members.map((member) => (
              <MemberItem
                key={member.id}
                activeMemberId={memberSelectId}
                member={member}
                currentUser={currentUser}
                onSelectMember={handleActiveMember}
              />
            ))}
          </div>
        </div>
        {/* 
        <div>
          <Label className="text-xs font-medium px-2 text-zinc-400">
            Не в сети - {members.length}
          </Label>
          <div className="space-y-0 pb-2 px-1">
            {members.map((member) => (
              <MemberItem
                key={member.id}
                activeMemberId={memberSelectId}
                member={member}
                onSelectMember={handleActiveMember}
              />
            ))}
          </div>
        </div> */}
      </ScrollArea>
    </div>
  );
};
