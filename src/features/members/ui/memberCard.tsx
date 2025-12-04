import { IMember } from "@/entities/server/types/types";
import { FC } from "react";
import { MemberCardBanner } from "./memberCardBanner";
import { MemberCardContent } from "./memberCardContent";
import { cn } from "@/shared";
import { ICurrentUser } from "@/entities/user/types";

interface IMemberCard {
  member: IMember;
  className?: string;
  currentUser: ICurrentUser | undefined;
}
export const MemberCard: FC<IMemberCard> = ({
  member,
  currentUser,
  className,
}) => {
  return (
    <div
      className={cn(
        "w-[306px] bg-gray-mode-600 border border-gray-mode-500 text-zinc-300 rounded-xl overflow-hidden shadow-xl",
        className
      )}
    >
      <MemberCardBanner
        member={member}
        isHideControl={currentUser?.id !== member.userId}
      />
      <MemberCardContent member={member} />
    </div>
  );
};
