import { ICurrentUser } from "@/entities/user/types";
import { IconTypes } from "@/shared/ui/icon/lib/icon";
import { Icon } from "@/shared/ui/icon/ui/icon";
import { AtSign } from "lucide-react";
import { FC } from "react";

interface IUserCardContent {
  currentUser: ICurrentUser;
}

export const UserCardContent: FC<IUserCardContent> = ({ currentUser }) => {
  return (
    <div className="px-5 pt-8 pb-4 space-y-5">
      <div className="mt-2 flex flex-col">
        <div className="flex space-x-1 items-center">
          <p className="font-bold text-lg text-white truncate cursor-pointer">
            {currentUser.username}
          </p>
          <span className="cursor-pointer pt-1">
            <Icon type={IconTypes.MAIL_VERIFIED} />
          </span>
        </div>

        <div className="flex space-x-2">
          <div className="flex items-center text-sm text-zinc-400 flex-1">
            <AtSign className="h-3 w-3 mr-0.5" />
            <span>{currentUser.username.toLowerCase()}</span>
          </div>
          <div className="flex items-center text-xs text-zinc-300">
            <span>2m ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};
