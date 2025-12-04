import { ICurrentUser } from "@/entities/user/types";
import { ChannelView } from "@/features/channel/ui/channelView";
import { ChatLoadingState } from "@/features/fallback/ui/skeletonChat";
import { useServerChannelById } from "@/features/server/hooks/useServerChannels";
import { useServerData } from "@/features/server/hooks/useServerData";
import { ServerEmptyChannel } from "@/features/server/ui/serverEmptyChannel";
import { ServerSidebar } from "@/features/server/ui/serverSidebar";
import { ViewLayout } from "@/widgets/ui/viewLayout";
import { Suspense } from "react";
import { useParams } from "react-router-dom";

const ChannelPage = () => {
  const { channelId, serverId } = useParams<{
    channelId: string;
    serverId: string;
  }>();

  if (!serverId) {
    return <div>Error: Channel ID or Server ID is missing</div>;
  }

  const {
    currentServer,
    currentUser,
    isLoadingChannels,
    isLoadingServer,
    serverChannels,
    serverMembers,
  } = useServerData({ serverId });

  const { data: findChannel, isLoading: isLoadingFindChannel } =
    useServerChannelById({
      serverId: currentServer.id,
      channelId,
    });
  return (
    <Suspense fallback={<div>Loading channel page...</div>}>
      <ViewLayout
        isLoading={isLoadingChannels || isLoadingServer}
        component={
          <ServerSidebar
            currentUser={currentUser ?? ({} as ICurrentUser)}
            currentServer={currentServer}
            serverChannels={serverChannels}
            serverMembers={serverMembers}
          />
        }
      >
        {isLoadingChannels || isLoadingServer || !currentUser ? (
          <ChatLoadingState isFullChat />
        ) : (
          findChannel && (
            <ChannelView
              members={serverMembers}
              channel={findChannel}
              server={currentServer}
              currentUser={currentUser}
            />
          )
        )}
        {!isLoadingFindChannel && !findChannel && <ServerEmptyChannel />}
      </ViewLayout>
    </Suspense>
  );
};

export default ChannelPage;
