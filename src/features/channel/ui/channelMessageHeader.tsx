import { ICurrentUser } from "@/entities/user/types";
import { FC } from "react";

interface IMessageHeader {
  member: ICurrentUser;
  timestamp: string;
}

export const MessageHeader: FC<IMessageHeader> = ({ member, timestamp }) => (
  <div className="flex items-center gap-x-2">
    <div className="flex items-center space-x-2">
      <p className="font-semibold text-sm hover:underline cursor-pointer text-zinc-300">
        {member.username}
      </p>
    </div>
    <span className="text-[11px] text-zinc-500 font-semibold">{timestamp}</span>
  </div>
);
