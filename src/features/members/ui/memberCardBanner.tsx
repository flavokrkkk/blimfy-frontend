import { IMember } from "@/entities/server/types/types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/shared/ui/dropdownMenu";
import { Image } from "@/shared/ui/image";
import { MoreVertical, UserPlus } from "lucide-react";
import { FC } from "react";

interface IMemberCardBanner {
  isHideControl: boolean;
  member: IMember;
}

export const MemberCardBanner: FC<IMemberCardBanner> = ({
  isHideControl,
  member,
}) => {
  return (
    <div className="h-[105px] bg-indigo-600 relative">
      {isHideControl && (
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            className={
              "p-2 rounded-full bg-indigo-700/50 border-2 border-indigo-400/30 hover:border-indigo-400/60 transition-colors"
            }
          >
            <UserPlus className="w-4 h-4 text-white" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger className="focus:outline-none" asChild>
              <button className="p-2 rounded-full bg-indigo-700/50 border-2 border-indigo-400/30 hover:border-indigo-400/60 transition-colors">
                <MoreVertical className="w-4 h-4 text-white" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="left"
              align="start"
              className="w-72 text-xs font-medium text-zinc-300 p-1 rounded-lg"
            >
              <DropdownMenuItem className="px-3 py-2.5 text-[13px] cursor-pointer">
                Полный профиль
              </DropdownMenuItem>
              <DropdownMenuSeparator className="my-1" />
              <DropdownMenuItem className="px-3 py-2.5 text-[13px] cursor-pointer focus:bg-rose-600/20 text-rose-600 transition-colors">
                Пожаловаться
              </DropdownMenuItem>
              <DropdownMenuItem className="px-3 py-2.5 text-[13px] cursor-pointer focus:bg-rose-600/20 text-rose-600 transition-colors">
                Заблокировать
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      )}

      <div className="absolute -bottom-10 left-4">
        <div className="relative">
          <Image
            alt="user-image"
            src={member.user.avatar || "/images/blimfy-logo-v2.png"}
            width={90}
            height={90}
            className="rounded-full border-[6px] border-gray-mode-600"
          />
        </div>
      </div>
    </div>
  );
};
