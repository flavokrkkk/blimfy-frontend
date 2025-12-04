import { UserAvatar } from "@/features/user/ui/userAvatar";
import { cn } from "@/shared";
import type { ReceivedChatMessage } from "@livekit/components-core";
import { tokenize, createDefaultGrammar } from "@livekit/components-core";
import * as React from "react";

export type MessageFormatter = (message: string) => React.ReactNode;

export interface ChatEntryProps extends React.HTMLAttributes<HTMLLIElement> {
  entry: ReceivedChatMessage;
  hideName?: boolean;
  hideTimestamp?: boolean;
  messageFormatter?: MessageFormatter;
}

export const ChatEntry: (
  props: ChatEntryProps & React.RefAttributes<HTMLLIElement>
) => React.ReactNode = React.forwardRef<HTMLLIElement, ChatEntryProps>(
  function ChatEntry(
    {
      entry,
      hideName = false,
      hideTimestamp = false,
      messageFormatter,
      ...props
    }: ChatEntryProps,
    ref
  ) {
    const [formattedMessage, userJson] = React.useMemo(() => {
      return messageFormatter
        ? (messageFormatter(entry.message) as unknown as string).split("|")
        : entry.message.split("|");
    }, [entry.message, messageFormatter]);
    const hasBeenEdited = !!entry.editTimestamp;
    const time = new Date(entry.timestamp);
    const locale = navigator ? navigator.language : "en-US";

    const user: { username: string; image: string } = JSON.parse(
      decodeURIComponent(userJson)
    );

    const displayName = user?.username;

    return (
      <li
        ref={ref}
        className={cn(
          "flex flex-col px-4 py-1 cursor-pointer hover:bg-[#32353b]  transition-colors",
          !hideName && "mt-4"
        )}
        title={time.toLocaleTimeString(locale, { timeStyle: "full" })}
        {...props}
      >
        <div className="flex items-start gap-3 p-1">
          <>
            <UserAvatar src={user.image} fallbackName={user.username} />

            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <strong className="font-semibold text-sm hover:underline cursor-pointer text-zinc-300">
                  {displayName}
                </strong>
                {(!hideTimestamp || hasBeenEdited) && (
                  <span className="text-xs text-[#72767d]">
                    {hasBeenEdited && " (edited) "}
                  </span>
                )}
              </div>
              <span className={cn("text-sm text-zinc-300")}>
                {formattedMessage}
              </span>
            </div>
          </>
          <span className="text-xs text-[#72767d]">
            {hasBeenEdited && " (edited) "}
            {time.toLocaleTimeString(locale, { timeStyle: "short" })}
          </span>
        </div>
      </li>
    );
  }
);

export function formatChatMessageLinks(message: string): React.ReactNode {
  return tokenize(message, createDefaultGrammar()).map((tok, i) => {
    if (typeof tok === `string`) {
      return tok;
    } else {
      const content = tok.content.toString();
      const href =
        tok.type === `url`
          ? /^http(s?):\/\//.test(content)
            ? content
            : `https://${content}`
          : `mailto:${content}`;
      return (
        <a
          className="lk-chat-link"
          key={i}
          href={href}
          target="_blank"
          rel="noreferrer"
        >
          {content}
        </a>
      );
    }
  });
}
