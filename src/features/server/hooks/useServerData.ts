import { ICurrentUser } from "@/entities/user/types";
import { useQueryCacheData } from "@/shared/hooks/useQueryCacheData";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useCurrentServer, useServerChannels } from "./useServerChannels";
import { useServerMembers } from "./useServerMembers";
import { useAllInvites } from "@/features/invite/hooks/useAllInvites";

export const useServerData = ({ serverId }: { serverId: string }) => {
  const currentUser = useQueryCacheData<ICurrentUser>([
    ECachedKeys.CURRENT_USER,
  ]);

  const { currentServer, isLoading: isLoadingServer } = useCurrentServer({
    serverId,
  });

  const { serverMembers } = useServerMembers({
    serverId,
    currentUser,
  });

  const { serverChannels, isLoading: isLoadingChannels } = useServerChannels({
    serverId,
  });

  useAllInvites({
    serverId,
  });

  return {
    isLoadingServer,
    isLoadingChannels,
    currentUser,
    currentServer,
    serverMembers,
    serverChannels,
  };
};
