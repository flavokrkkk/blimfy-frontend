import { friendStatusIcons } from "@/features/friend/libs/friendStatusIcon";
import { IMockFriend } from "@/shared/libs/utils/mockFriends";
import { FC, PropsWithChildren } from "react";

export const UserWrapperStatus: FC<
  PropsWithChildren & { status: IMockFriend["status"] }
> = ({ status, children }) => {
  return (
    <div className="relative mr-3">
      {children}
      <div className="absolute -bottom-0.5 -right-0.5 bg-zinc-900 rounded-full p-0.5">
        {friendStatusIcons[status]}
      </div>
    </div>
  );
};
