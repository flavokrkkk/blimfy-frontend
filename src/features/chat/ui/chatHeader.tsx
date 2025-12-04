import { IChannel } from "@/entities/channel/types/types";
import { ServerMobileToggle } from "@/features/server/ui/serverMobileToggle";
import { SocketIndicator } from "@/features/socket/ui/socketIndicator";
import { UserAvatar } from "@/features/user/ui/userAvatar";
import { cn } from "@/shared";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import {
  ArrowLeft,
  Bell,
  Hash,
  Pin,
  SearchIcon,
  UsersRound,
} from "lucide-react";
import { FC } from "react";

interface IChatHeader {
  serverId: string;
  channel: IChannel;
  type: "channel" | "conversation";
  imageUrl?: string;
  isHideSideBar: boolean;
  isDisabled: boolean;
  isPinnedView: boolean;
  togglePinnedView: () => void;
  toggleSidebar: () => void;
}
export const ChatHeader: FC<IChatHeader> = ({
  channel,
  isDisabled,
  isPinnedView,
  isHideSideBar,
  serverId,
  imageUrl,
  type,
  togglePinnedView,
  toggleSidebar,
}) => {
  return (
    <div
      className={cn(
        "text-md sticky shrink-0 font-semibold pl-6 flex items-center h-[44px] border-neutral-800 border-b"
      )}
    >
      <ServerMobileToggle serverId={serverId} />
      {type === "channel" && !isPinnedView && (
        <Hash className="w-5 h-5 text-zinc-400 mr-2" />
      )}
      {type === "conversation" && (
        <UserAvatar
          fallbackName={channel.name}
          src={imageUrl}
          className="h-8 w-8 md:h-6 md:w-6 mr-3"
        />
      )}
      {!isPinnedView && (
        <p className="font-semibold text-md text-zinc-300">{channel.name}</p>
      )}

      {isPinnedView && (
        <div className="flex space-x-2 items-center">
          <button onClick={togglePinnedView}>
            <ArrowLeft className="w-5 h-5 text-zinc-400 cursor-pointer hover:scale-125 transition-all hover:-translate-x-1 hover:text-white" />
          </button>
          <p className="font-semibold text-md text-zinc-300">
            32 закрепленных сообщения
          </p>
        </div>
      )}

      <div className="ml-auto flex items-center space-x-[19px]">
        <div className="flex space-x-4">
          {type === "channel" && (
            <button>
              <Bell className="h-5 w-5 cursor-pointer rotate-45 text-zinc-400" />
            </button>
          )}
          {type === "channel" && (
            <button onClick={togglePinnedView}>
              <Pin
                className={cn(
                  "h-5 w-5 cursor-pointer rotate-45 text-zinc-400",
                  isPinnedView ? "text-white" : "text-zinc-400"
                )}
              />
            </button>
          )}
          {type === "channel" && (
            <button disabled={isDisabled} onClick={toggleSidebar}>
              <UsersRound
                className={cn(
                  "h-5 w-5 cursor-pointer",
                  !isHideSideBar ? "text-white" : "text-zinc-400"
                )}
              />
            </button>
          )}
        </div>

        <div className="w-64 px-2">
          <button className="group px-2 w-full py-2 rounded-lg flex items-center bg-gray-mode-400/60 border border-zinc-800 gap-x-2 hover:bg-z/10 bg-zinc-gray transition-all">
            <SearchIcon className="w-4 h-4 text-zinc-400" />
            <p className="font-medium text-xs text-zinc-400 group-hover:text-zinc-300 transition-all">
              Поиск
            </p>
          </button>
        </div>
      </div>
      {channel.type === EChannelType.VOICE && (
        <div className="ml-auto flex items-center pr-6">
          {" "}
          <SocketIndicator />
        </div>
      )}
    </div>
  );
};
