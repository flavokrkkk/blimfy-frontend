import { cn } from "@/shared";
import { FC } from "react";
import { TextMarkdownWrapper } from "@/features/text/ui/textMarkdownWrapper";

interface IMessageEdited {
  content: string;
  isEdited: boolean;
}

export const ChannelMessage: FC<IMessageEdited> = ({ content, isEdited }) => {
  return (
    <div className={cn("text-sm text-zinc-300 flex break-all")}>
      <TextMarkdownWrapper content={content} />
      {isEdited && (
        <span className="text-[10px] mx-2 text-zinc-500 dark:text-zinc-400">
          (edited)
        </span>
      )}
    </div>
  );
};
