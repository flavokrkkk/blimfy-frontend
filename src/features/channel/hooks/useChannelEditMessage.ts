import { modifyTextMessage } from "@/entities/channel/libs/channelService";
import { IChannelMessage } from "@/entities/channel/types/types";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useMutation } from "@tanstack/react-query";

export const useEditMessage = ({ channelId }: { channelId: string }) => {
  const { isPending, mutate } = useMutation({
    mutationKey: ["channel-edit-message"],
    mutationFn: modifyTextMessage,
    onSuccess: (updateMessage) => {
      queryClient.setQueryData(
        [ECachedKeys.CHANNEL_MESSAGES, channelId],
        (oldData: { pages: Array<{ items: Array<IChannelMessage> }> }) => {
          if (!oldData || !oldData.pages || oldData.pages.length === 0) {
            return oldData;
          }

          const newData = oldData.pages.map((page) => ({
            ...page,
            items: page.items.map((item) =>
              item.id === updateMessage.id ? updateMessage : item
            ),
          }));
          return { ...oldData, pages: newData };
        }
      );
    },
  });

  return {
    isPending,
    handleChangeMessage: mutate,
  };
};
