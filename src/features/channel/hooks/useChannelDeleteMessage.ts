import { deleteTextMessage } from "@/entities/channel/libs/channelService";
import { IChannelMessage } from "@/entities/channel/types/types";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useMutation } from "@tanstack/react-query";

export const useChannelDeleteMessage = ({
  messageId,
  channelId,
}: {
  messageId: string;
  channelId: string;
}) => {
  const { toggleModal } = useActions();

  const { mutate, isPending } = useMutation({
    mutationKey: ["delete-message"],
    mutationFn: deleteTextMessage,
    onSuccess: () => {
      queryClient.setQueryData(
        [ECachedKeys.CHANNEL_MESSAGES, channelId],
        (oldData: { pages: Array<{ items: Array<IChannelMessage> }> }) => {
          if (!oldData || !oldData.pages || oldData.pages.length === 0) {
            return oldData;
          }

          const newData = oldData.pages.map((page) => ({
            ...page,
            items: page.items.filter((message) => message.id !== messageId),
          }));
          return { ...oldData, pages: newData };
        }
      );

      toggleModal(false);
    },
  });

  return {
    isPending,
    mutate,
  };
};
