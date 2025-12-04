import React, { FC, Fragment, useRef, useState } from "react";
import { ChatLoadingState } from "@/features/fallback/ui/skeletonChat";
import { useChannelQuery } from "../hooks/useChannelQuery";
import { ChatErrorState } from "@/features/chat/ui/chatErrorState";
import { ChatWelcome } from "@/features/chat/ui/chatWelcome";
import { ChannelMessageItem } from "./channelMessageItem";
import { useChannelSocket } from "../hooks/useChannelSocket";
import { useChatScroll } from "@/features/chat/hooks/useChatScroll";
import { IChannel } from "@/entities/channel/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { ChatSkeletons } from "@/features/chat/ui/chatSkeletons";
import { ArrowDown } from "lucide-react";
import { cn } from "@/shared";
import { ChatPinnedPanel } from "@/features/chat/ui/chatPinnedPanel";
import { shouldAddDate } from "@/shared/libs/utils/formatDate";

interface IChannelMessages {
  isHideSideBar: boolean;
  mode?: "pinned" | "chat";
  currentUser: ICurrentUser;
  channel: IChannel;
}

export const ChannelMessages: FC<IChannelMessages> = React.memo(
  ({ isHideSideBar, mode = "chat", channel, currentUser }) => {
    const [isEditing, setIsEditing] = useState("");

    const {
      data: messages,
      fetchNextPage,
      hasNextPage,
      isFetchingNextPage,
      status,
    } = useChannelQuery({
      channelId: channel.id,
    });

    const contentRef = useRef<HTMLDivElement>(null);

    const bottomRef = useRef<HTMLDivElement | null>(null);

    useChannelSocket({ channelId: channel.id });

    const { isAtBottom, scrollToBottom } = useChatScroll({
      chatRef: contentRef,
      bottomRef,
      channelId: channel.id,
      loadMore: fetchNextPage,
      shouldLoadMore: !isFetchingNextPage && !!hasNextPage,
      count: messages.length ?? 0,
    });

    if (status === "pending") return <ChatLoadingState />;

    if (status === "error") return <ChatErrorState />;

    return (
      <div className="flex flex-col mt-[0.4px] w-full">
        {mode !== "pinned" && <ChatPinnedPanel />}

        <div
          className="flex-1 flex flex-col overflow-y-auto relative"
          ref={contentRef}
          style={{
            maxHeight: "calc(100vh - 60px - 80px)",
          }}
        >
          {!isAtBottom && (
            <button
              className={cn(
                "fixed bottom-24 z-10 w-12 h-12 duration-200 rounded-full bg-gray-mode-200 hover:bg-gray-mode-600 flex items-center justify-center shadow-lg transition-all",
                isHideSideBar ? "right-4" : "right-[272px]"
              )}
              aria-label="Scroll to bottom"
              onClick={scrollToBottom}
            >
              <ArrowDown className="text-zinc-300" />
            </button>
          )}
          {!hasNextPage && <div className="flex-1" />}
          {!hasNextPage && mode !== "pinned" && (
            <Fragment>
              <ChatWelcome type={"channel"} name={channel.name} />
            </Fragment>
          )}
          {hasNextPage && (
            <div className="flex flex-col items-start justify-start">
              {isFetchingNextPage ? (
                <ChatSkeletons />
              ) : (
                <button className="text-zinc-500 text-transparent text-xs my-1 transition-all" />
              )}
            </div>
          )}
          <div className="flex flex-col-reverse mt-auto">
            {messages.map((message, index) => {
              const shouldAddDivider = shouldAddDate(
                messages,
                message.createdDate,
                index
              );
              return (
                <ChannelMessageItem
                  key={message.id}
                  editMessageId={isEditing}
                  message={message}
                  mode={mode}
                  currentUser={currentUser}
                  isUpdated={message.updatedDate !== message.createdDate}
                  shouldAddDivider={shouldAddDivider}
                  setIsEditing={setIsEditing}
                />
              );
            })}
          </div>
          <div ref={bottomRef} />
        </div>
      </div>
    );
  }
);
