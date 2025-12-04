import { User, Plus, X, MessageCircle, MoreVertical } from "lucide-react";
import { IMockFriend } from "@/shared/libs/utils/mockFriends";
import { Image } from "@/shared/ui/image";
import { UserWrapperStatus } from "@/features/user/ui/userWrapperStatus";
import { cn } from "@/shared";
import TooltipAction from "@/shared/ui/tooltipAction";

interface FriendListItemProps {
  friend: IMockFriend;
  mode?: "default" | "invite" | "list";
  listClassName?: string;
  userClassName?: string;
}

export const FriendListItem = ({
  friend,
  mode = "default",
  userClassName,
  listClassName,
}: FriendListItemProps) => {
  return (
    <div
      className={cn(
        "flex items-center px-2 py-1.5 hover:bg-gray-700/30 cursor-pointer rounded-xl transition-colors group",
        listClassName
      )}
    >
      <UserWrapperStatus status={friend.status}>
        {friend.avatar ? (
          <Image
            src={friend.avatar}
            alt={friend.username}
            className="w-9 h-9 rounded-full"
          />
        ) : (
          <div className="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center">
            <User className="text-white" size={20} />
          </div>
        )}
      </UserWrapperStatus>
      <div className={cn("flex-1 min-w-0 text-zinc-400", userClassName)}>
        <p className="font-medium truncate text-sm">{friend.username}</p>
      </div>
      {mode === "default" && (
        <button className="flex opacity-0 group-hover:opacity-100 transition-opacity text">
          <X className="text-zinc-400 hover:text-zinc-300 transition h-4 w-4" />
        </button>
      )}
      {mode === "invite" && (
        <div>
          <button className="border border-green-500 group-hover:bg-green-700 px-3 rounded-lg py-[5px]">
            <Plus className="w-4 h-4 text-green-500 group-hover:text-white" />
          </button>
        </div>
      )}
      {mode === "list" && (
        <div className="flex text-zinc-500 space-x-3">
          <button className="group-hover:bg-gray-mode-500 p-2 rounded-full border group-hover:border-zinc-700 border-transparent">
            <TooltipAction label="Сообщение" className="mb-3">
              <MessageCircle className="h-5 w-5" />
            </TooltipAction>
          </button>
          <button className="group-hover:bg-gray-mode-500 p-2 rounded-full border group-hover:border-zinc-700 border-transparent">
            <TooltipAction label="Ещё" className="mb-3">
              <MoreVertical className="h-5 w-5" />
            </TooltipAction>
          </button>
        </div>
      )}
    </div>
  );
};
