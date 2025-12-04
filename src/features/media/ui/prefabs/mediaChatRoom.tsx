import type { ChatMessage, ChatOptions } from "@livekit/components-core";
import {
  ChatCloseIcon,
  useChat,
  useMaybeLayoutContext,
} from "@livekit/components-react";
import * as React from "react";
import { cloneSingleChild } from "../../libs/variables";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomSelectors } from "@/entities/mediaRoom/models/store/mediaRoomSlice";
import { MessageCircleMore } from "lucide-react";
import { ChatToggle } from "../controls/chatToggle";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { ChatEntry, MessageFormatter } from "./chatEntry";
import { ChatWelcome } from "@/features/chat/ui/chatWelcome";
import { ChatInputField } from "@/features/chat/ui/chatInputField";
import TooltipAction from "@/shared/ui/tooltipAction";

export interface ChatProps
  extends React.HTMLAttributes<HTMLDivElement>,
    ChatOptions {
  messageFormatter?: MessageFormatter;
}

export function Chat({
  messageFormatter,
  messageDecoder,
  messageEncoder,
  channelTopic,
  ...props
}: ChatProps) {
  const selectRoom = useAppSelector(mediaRoomSelectors.selectRoom);
  const currentUser = useAppSelector(mediaRoomSelectors.currentUser);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const ulRef = React.useRef<HTMLUListElement>(null);

  const chatOptions: ChatOptions = React.useMemo(() => {
    return { messageDecoder, messageEncoder, channelTopic };
  }, [messageDecoder, messageEncoder, channelTopic]);

  const { send, chatMessages, isSending } = useChat(chatOptions);

  const layoutContext = useMaybeLayoutContext();
  const lastReadMsgAt = React.useRef<ChatMessage["timestamp"]>(0);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (inputRef.current && inputRef.current.value.trim() !== "") {
      if (send) {
        const requestData = {
          image: currentUser?.avatar,
          username: currentUser?.username,
        };
        const encodedUsername = encodeURIComponent(JSON.stringify(requestData));
        await send(`${inputRef.current.value}|${encodedUsername}`);
        inputRef.current.value = "";
        inputRef.current.focus();
      }
    }
  }

  React.useEffect(() => {
    if (ulRef) {
      ulRef.current?.scrollTo({ top: ulRef.current.scrollHeight });
    }
  }, [ulRef, chatMessages]);

  React.useEffect(() => {
    if (!layoutContext || chatMessages.length === 0) {
      return;
    }

    if (
      layoutContext.widget.state?.showChat &&
      chatMessages.length > 0 &&
      lastReadMsgAt.current !== chatMessages[chatMessages.length - 1]?.timestamp
    ) {
      lastReadMsgAt.current = chatMessages[chatMessages.length - 1]?.timestamp;
      return;
    }

    const unreadMessageCount = chatMessages.filter(
      (msg) => !lastReadMsgAt.current || msg.timestamp > lastReadMsgAt.current
    ).length;

    const { widget } = layoutContext;
    if (
      unreadMessageCount > 0 &&
      widget.state?.unreadMessages !== unreadMessageCount
    ) {
      widget.dispatch?.({ msg: "unread_msg", count: unreadMessageCount });
    }
  }, [chatMessages, layoutContext?.widget]);

  return (
    <div
      {...props}
      className="grid grid-rows-[48px_1fr_var(--lk-control-bar-height)] w-[max(200px,55ch)] rounded-l-xl shadow-2xl ml-2 border-l border-t border-b border-neutral-800 bg-gray-mode-400 h-full"
    >
      <div className="h-[48px] relative shadow-xl flex items-center justify-between px-4 border-b border-neutral-800">
        <div className="flex items-center space-x-2">
          <span className="relative p-1 cursor-pointer">
            <MessageCircleMore className="h-5 w-5 text-white transition-all duration-300 hover:rotate-12 hover:scale-110" />
          </span>
          <h2 className="font-semibold text-zinc-200 flex items-center">
            {selectRoom?.name}
          </h2>
        </div>

        {layoutContext && (
          <TooltipAction label="Закрыть" side="bottom">
            <ChatToggle className="text-zinc-400 hover:text-zinc-200 bg-neutral-800 hover:bg-neutral-700 rounded-md p-1.5 transition-all hover:rotate-90">
              <ChatCloseIcon className="h-4 w-4" />
            </ChatToggle>
          </TooltipAction>
        )}
      </div>
      {!chatMessages.length && (
        <div className="h-full flex flex-col justify-end">
          <ChatWelcome name={selectRoom?.name ?? "room"} type="channel" />
        </div>
      )}
      {!!chatMessages.length && (
        <ScrollArea className="w-full">
          {props.children
            ? chatMessages.map((msg, idx) =>
                cloneSingleChild(props.children, {
                  entry: msg,
                  key: msg.id ?? idx,
                  messageFormatter,
                })
              )
            : chatMessages.map((msg, idx, allMsg) => {
                const hideName = idx >= 1 && allMsg[idx - 1].from === msg.from;
                const hideTimestamp =
                  idx >= 1 &&
                  msg.timestamp - allMsg[idx - 1].timestamp < 60_000;

                return (
                  <ChatEntry
                    key={msg.id ?? idx}
                    hideName={hideName}
                    hideTimestamp={hideName === false ? false : hideTimestamp}
                    entry={msg}
                    messageFormatter={messageFormatter}
                  />
                );
              })}
        </ScrollArea>
      )}
      <form
        className="border-t border-zinc-700 flex items-center w-full h-full"
        onSubmit={handleSubmit}
      >
        <div className="relative p-4 w-full">
          <ChatInputField
            disabled={isSending}
            ref={inputRef}
            onSudmit={() => {}}
            className="p-0"
            emojiClassName="top-[13px] right-4"
            inputClassName="py-[22px] border-zinc-700 px-4 placeholder:font-medium placeholder:text-[13px]"
            placeholder={`Написать @${selectRoom?.name}`}
            onInput={(ev) => ev.stopPropagation()}
            onKeyDown={(ev) => ev.stopPropagation()}
            onKeyUp={(ev) => ev.stopPropagation()}
          />
        </div>
      </form>
    </div>
  );
}
