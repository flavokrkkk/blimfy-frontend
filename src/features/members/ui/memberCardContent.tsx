import { IMember } from "@/entities/server/types/types";
import { ChatInputField } from "@/features/chat/ui/chatInputField";
import { FC } from "react";

interface MemberCardContentProps {
  member: IMember;
  children?: React.ReactNode;
}

export const MemberCardContent: FC<MemberCardContentProps> = ({
  member,
  children,
}) => {
  return (
    <div className="px-4 pt-8 pb-4 space-y-2">
      <div className="mt-2">
        <p className="font-bold text-lg text-white truncate">
          {member.nick || member.user.username}
        </p>
        <p className="text-xs text-zinc-400 mt-1">1 общий сервер</p>
      </div>

      <div className="text-[13px]">
        <div>
          <p className="text-zinc-300">
            <span className="font-semibold text-white">Name:</span>{" "}
            {member.user.username}
          </p>
          <p className="text-zinc-300">
            <span className="font-semibold text-white">Hobbies:</span> Coding,
            Gaming
          </p>
        </div>
      </div>

      {children || (
        <div className="pt-2">
          <ChatInputField
            value=""
            type="edit"
            onSudmit={() => {}}
            className="p-0"
            emojiClassName="top-[13px] right-4"
            inputClassName="py-[22px] border-zinc-700 px-4 placeholder:font-medium placeholder:text-[13px]"
            placeholder={`Написать @${member.user.username}`}
            onChange={() => {}}
          />
        </div>
      )}
    </div>
  );
};
