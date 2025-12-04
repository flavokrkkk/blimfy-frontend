import { IChannel } from "@/entities/channel/types/types";
import { IMember, IServerDto } from "@/entities/server/types/types";
import { ChatHeader } from "@/features/chat/ui/chatHeader";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { FC, useCallback, useState } from "react";
import { ChannelInput } from "./channelInput";
import { ChannelMessages } from "./channelMessages";
import { ICurrentUser } from "@/entities/user/types";
import { ServerMembersSidebar } from "@/features/server/ui/serverMembersSidebar";
import { cn } from "@/shared";
import { uiSelectors } from "@/entities/ui/model/store/uiSlice";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useActions } from "@/shared/hooks/useActions";
import { useResizes } from "@/shared/hooks/useResize";
import MediaRoom from "@/features/media/ui/mediaRoom";
import { Button } from "@/shared/ui/button";
import { PinOff } from "lucide-react";
interface IChannelView {
  channel: IChannel;
  server: IServerDto;
  members: Array<IMember>;
  currentUser: ICurrentUser;
}

export const ChannelView: FC<IChannelView> = ({
  channel,
  server,
  members,
  currentUser,
}) => {
  const { toggleSidebar, setSidebarState } = useActions();
  const [isPinnedView, setIsPinnedView] = useState(false);
  const isSidebarHidden = useAppSelector(uiSelectors.isSidebarHidden);

  const toggleHideSidebar = () => toggleSidebar();

  const handleResize = useCallback(() => {
    if (window.innerWidth < 1024) {
      setSidebarState(true);
    }
  }, [toggleSidebar]);

  const togglePinnedView = useCallback(() => {
    setIsPinnedView((p) => !p);
  }, []);

  const { isLgView } = useResizes(handleResize);

  return (
    <div className="flex h-full flex-col">
      {channel.type !== EChannelType.VOICE && (
        <ChatHeader
          isPinnedView={isPinnedView}
          isDisabled={isLgView}
          isHideSideBar={isSidebarHidden}
          channel={channel}
          type="channel"
          serverId={server.id}
          togglePinnedView={togglePinnedView}
          toggleSidebar={toggleHideSidebar}
        />
      )}
      <div className="flex flex-1 min-h-0">
        {channel.type === EChannelType.TEXT && !isPinnedView && (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex-1 min-h-0 overflow-hidden flex">
              <ChannelMessages
                isHideSideBar={isSidebarHidden}
                channel={channel}
                currentUser={currentUser}
              />
            </div>
            <ChannelInput channel={channel} />
          </div>
        )}
        {channel.type === EChannelType.TEXT && isPinnedView && (
          <div className="flex relative flex-col flex-1 justify-between items-center h-full">
            <ChannelMessages
              mode="pinned"
              isHideSideBar={isSidebarHidden}
              channel={channel}
              currentUser={currentUser}
            />
            <div className="absolute bottom-6">
              <Button
                variant={"indigo"}
                size={"lg"}
                className="px-4 py-6 rounded-xl text-[13px] font-semibold"
              >
                <PinOff className="w-5 h-5" />
                Открепить 32 сообщения
              </Button>
            </div>
          </div>
        )}
        {channel.type === EChannelType.VOICE && (
          <MediaRoom
            audio
            video={false}
            chatId={channel.id}
            channel={channel}
            type="channel"
            currentUser={currentUser}
          />
        )}
        {channel.type === EChannelType.TEXT && (
          <ServerMembersSidebar
            members={members}
            currentUser={currentUser}
            className={cn(isSidebarHidden ? "hidden" : "flex")}
          />
        )}
      </div>
    </div>
  );
};
