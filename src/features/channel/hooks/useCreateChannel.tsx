import { createChannel } from "@/entities/channel/libs/channelService";
import { IChannel } from "@/entities/channel/types/types";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export const useCreateChannel = () => {
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationKey: [ECachedKeys.CREATE_CHANNEL],
    mutationFn: createChannel,
    onSuccess: (newChannel) => {
      const serverChannels = queryClient.getQueryData<Array<IChannel>>([
        ECachedKeys.SERVER_CHANNELS,
        newChannel.serverId,
      ]);

      queryClient.setQueryData<IChannel[]>(
        [ECachedKeys.SERVER_CHANNELS, newChannel.serverId],
        (oldServers = []) => [...oldServers, newChannel]
      );

      if (!serverChannels?.length) {
        navigate(
          `/${ERouteNames.CHANNELS_ROUTE}/${newChannel.serverId}/${newChannel.id}`
        );
      }
    },
  });

  return {
    isPending,
    createChannel: mutate,
  };
};
