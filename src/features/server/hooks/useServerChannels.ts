import { getChannelById } from "@/entities/channel/libs/channelService";
import {
  getAllChannelsServer,
  getServerById,
} from "@/entities/server/libs/serverService";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useSuspenseQuery } from "@tanstack/react-query";

export const useServerChannels = ({ serverId }: { serverId: string }) => {
  const { data: serverChannels, isLoading } = useSuspenseQuery({
    queryKey: [ECachedKeys.SERVER_CHANNELS, serverId],
    queryFn: () => getAllChannelsServer({ serverId }),
  });

  return {
    isLoading,
    serverChannels: serverChannels || [],
  };
};

export const useServerChannelById = ({
  serverId,
  channelId,
}: {
  serverId: string | undefined;
  channelId: string | undefined;
}) => {
  const { data, isLoading, error } = useSuspenseQuery({
    queryKey: [ECachedKeys.CHANNEL, channelId],
    queryFn: () =>
      channelId && serverId
        ? getChannelById({ channelId })
        : Promise.resolve(null),
  });

  return {
    isLoading,
    error,
    data,
  };
};

export const useCurrentServer = ({ serverId }: { serverId: string }) => {
  const {
    data: currentServer,
    isLoading,
    error,
  } = useSuspenseQuery({
    queryKey: [ECachedKeys.CURRENT_SERVER, serverId],
    queryFn: () => getServerById({ serverId }),
  });

  return {
    error,
    isLoading,
    currentServer,
  };
};
