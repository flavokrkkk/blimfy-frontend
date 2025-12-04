import { IChannelMessage } from "@/entities/channel/types/types";
import { useWebSocketEvents } from "@/features/server/hooks/useSocketEvent";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { ESocketEvents } from "@/shared/libs/utils/socketEvents";

export const useChannelSocket = ({ channelId }: { channelId: string }) => {
  const handleSetMessages = (messageData: { message: IChannelMessage }) => {
    queryClient.setQueryData(
      [ECachedKeys.CHANNEL_MESSAGES, channelId],
      (oldData: { pages: Array<{ items: Array<IChannelMessage> }> }) => {
        console.log(oldData);
        if (!oldData || !oldData.pages || oldData.pages.length === 0) {
          return {
            pages: [{ items: [messageData.message], nextCursor: null }],
          };
        }
        const newData = [...oldData.pages];
        newData[0] = {
          ...newData[0],
          items: [messageData.message, ...newData[0].items],
        };
        return {
          ...oldData,
          pages: newData,
        };
      }
    );
  };

  const handleRemoveMessage = ({ messageId }: { messageId: string }) => {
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
  };

  useWebSocketEvents(
    ESocketEvents.NEW_TEXT_MESSAGE,
    (message: IChannelMessage) => handleSetMessages({ message })
  );

  useWebSocketEvents(ESocketEvents.REMOVE_TEXT_MESSAGE, (messageId: string) =>
    handleRemoveMessage({ messageId })
  );
};
