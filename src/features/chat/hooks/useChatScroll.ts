import { RefObject, useCallback, useEffect, useRef, useState } from "react";

type ChatScrollProps = {
  chatRef: RefObject<HTMLDivElement | null>;
  bottomRef: RefObject<HTMLDivElement | null>;
  shouldLoadMore: boolean;
  loadMore: () => void;
  channelId: string;
  count: number;
};

export const useChatScroll = ({
  count,
  chatRef,
  bottomRef,
  shouldLoadMore,
  channelId,
  loadMore,
}: ChatScrollProps) => {
  const [hasInitialized, setHasInitialized] = useState(false);
  const scrollPositions = useRef(new Map<string, number>());
  const [isAtBottom, setIsAtBottom] = useState(true);

  const scrollToBottom = useCallback(() => {
    if (bottomRef.current && chatRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
      setIsAtBottom(true);
    }
  }, [bottomRef, chatRef]);

  useEffect(() => {
    setHasInitialized(false);
  }, [channelId]);

  useEffect(() => {
    const topDiv = chatRef.current;
    if (topDiv === undefined || topDiv === null) return;

    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = topDiv;
      scrollPositions.current.set(channelId, scrollTop);
      const isBottom = scrollHeight - scrollTop - clientHeight < 10;
      setIsAtBottom(isBottom);

      if (scrollTop === 0 && shouldLoadMore) {
        loadMore();
      }
    };

    topDiv.addEventListener("scroll", handleScroll);

    return () => {
      topDiv.removeEventListener("scroll", handleScroll);
    };
  }, [shouldLoadMore, loadMore, chatRef.current, channelId]);

  useEffect(() => {
    const previousScrollTop = scrollPositions.current.get(channelId);
    const shouldAutoScroll = () => {
      if (!chatRef.current || !bottomRef.current) return false;
      if (!hasInitialized) return true;

      const { scrollHeight, scrollTop, clientHeight } = chatRef.current;
      const distanceFromBottom = scrollHeight - scrollTop - clientHeight;
      return distanceFromBottom <= 100;
    };

    if (previousScrollTop === undefined) {
      if (shouldAutoScroll()) {
        scrollToBottom();
        setHasInitialized(true);
      }
    } else {
      chatRef.current?.scrollTo({ top: previousScrollTop });
    }
  }, [
    count,
    chatRef.current,
    bottomRef.current,
    hasInitialized,
    scrollToBottom,
  ]);

  return {
    isAtBottom,
    scrollToBottom,
  };
};
