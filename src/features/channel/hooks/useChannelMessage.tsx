import { createTextMessage } from "@/entities/channel/libs/channelService";
import { IChannelMessage } from "@/entities/channel/types/types";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useMutation } from "@tanstack/react-query";

export const useChannelMessage = ({ channelId }: { channelId: string }) => {
  const { mutate } = useMutation({
    mutationKey: ["new-message", channelId],
    mutationFn: createTextMessage,
    onSuccess: (data) => {
      queryClient.setQueryData(
        [ECachedKeys.CHANNEL_MESSAGES, channelId],
        (oldData: { pages: Array<{ items: Array<IChannelMessage> }> }) => {
          if (!oldData || !oldData.pages || oldData.pages.length === 0) {
            return {
              pages: [{ items: [data], nextCursor: null }],
            };
          }
          const newData = [...oldData.pages];
          newData[0] = {
            ...newData[0],
            items: [data, ...newData[0].items],
          };
          return {
            ...oldData,
            pages: newData,
          };
        }
      );
    },
  });

  return {
    sendMessage: mutate,
  };
};
