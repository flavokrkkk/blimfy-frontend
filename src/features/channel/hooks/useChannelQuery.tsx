import { getChannelMessages } from "@/entities/channel/libs/channelService";
import { IChannelMessage } from "@/entities/channel/types/types";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useInfiniteQuery } from "@tanstack/react-query";

export interface MessagePage {
  items: IChannelMessage[];
  nextCursor: string | null;
}

export interface IChatQuery {
  channelId: string;
}

export const useChannelQuery = ({ channelId }: IChatQuery) => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchNextPageError,
    status,
    isFetchingNextPage,
  } = useInfiniteQuery<MessagePage, Error>({
    queryKey: [ECachedKeys.CHANNEL_MESSAGES, channelId],
    queryFn: async ({ pageParam }) => {
      const pageNumber =
        typeof pageParam === "string" ? parseInt(pageParam) : 0;

      const pageSize = 20;

      const messages = await getChannelMessages({
        messageInfo: {
          pageNumber,
          pageSize,
          channelId,
        },
      });

      return {
        items: messages,
        nextCursor:
          messages.length === pageSize ? (pageNumber + 1).toString() : null,
      };
    },
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    initialPageParam: "0",
    refetchInterval: false,
    select: (data) => {
      const messages = [
        ...new Map(
          data.pages
            .flatMap((page) => page.items)
            .map((message) => [message.id, message])
        ).values(),
      ];

      return {
        pages: [
          {
            items: messages,
            nextCursor: data.pages[data.pages.length - 1].nextCursor,
          },
        ],
        pageParams: data.pageParams,
      };
    },
  });

  return {
    data: data?.pages.flatMap((page) => page.items) ?? [],
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    status,
  };
};
