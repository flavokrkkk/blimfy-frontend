import { modifyChannel } from "@/entities/channel/libs/channelService";
import { IChannel } from "@/entities/channel/types/types";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useMutation } from "@tanstack/react-query";

export const useUpdateChannel = ({
  serverId,
  channelId,
}: {
  serverId: string;
  channelId: string;
}) => {
  const { mutate, isPending } = useMutation({
    mutationKey: [ECachedKeys.UPDARE_CHANNEL],
    mutationFn: modifyChannel,
    onSuccess: (updateChannel) => {
      const previousCurrentChannel = queryClient.getQueryData<IChannel>([
        ECachedKeys.CHANNEL,
        channelId,
      ]);

      queryClient.setQueryData<IChannel[]>(
        [ECachedKeys.SERVER_CHANNELS, serverId],
        (old = []) =>
          old.map((item) =>
            item.id === updateChannel.id ? updateChannel : item
          )
      );

      if (previousCurrentChannel?.id === updateChannel.id) {
        queryClient.setQueryData(
          [ECachedKeys.CHANNEL, channelId],
          updateChannel
        );
      }
    },
  });

  return {
    isPending,
    updatedChannel: mutate,
  };
};
