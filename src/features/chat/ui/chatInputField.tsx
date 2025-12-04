import { TypeChatFormSchema } from "@/features/channel/schemes/chatFormShcema";
import { Sticker } from "@/features/emoji/libs/stickers";
import { EmojiPickerBar } from "@/features/emoji/ui/emojiPicker";
import { cn } from "@/shared";
import { Textarea } from "@/shared/ui/textarea";
import { Plus } from "lucide-react";
import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";

interface ChatInputFieldProps {
  value?: string;
  type?: "default" | "edit";
  onChange?: (value: string) => void;
  placeholder?: string;
  onFileAttach?: (file?: string) => void;
  className?: string;
  inputClassName?: string;
  emojiClassName?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  onInput?: React.FormEventHandler<HTMLTextAreaElement>;
  onKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  onKeyUp?: React.KeyboardEventHandler<HTMLTextAreaElement>;
  inputRef?: React.Ref<HTMLTextAreaElement>;
  onSudmit?: (values: TypeChatFormSchema) => void;
}

export const ChatInputField = React.forwardRef<
  HTMLTextAreaElement,
  ChatInputFieldProps
>(
  (
    {
      value,
      onChange = () => {},
      placeholder,
      onFileAttach,
      className,
      emojiClassName,
      inputClassName,
      autoFocus = true,
      type = "default",
      disabled = false,
      onKeyDown,
      onSudmit,
      onKeyUp,
    },
    ref
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    React.useImperativeHandle(ref, () => textareaRef.current!);

    const handleFileAttach = () => onFileAttach && onFileAttach();

    const adjustHeight = useCallback(() => {
      const textarea = textareaRef.current;
      if (!textarea) {
        console.warn("Textarea ref is not set");
        return;
      }

      const { selectionStart, selectionEnd } = textarea;

      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;

      textarea.setSelectionRange(selectionStart, selectionEnd);
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      onKeyDown?.(e);

      const startPos = e.currentTarget.selectionStart;
      const endPos = e.currentTarget.selectionEnd;

      setTimeout(() => {
        if (e.currentTarget) {
          try {
            adjustHeight();
            e.currentTarget.setSelectionRange(startPos, endPos);
          } catch (error) {
            console.warn("Selection update error:", error);
          }
        }
      }, 0);
    };

    useLayoutEffect(() => {
      if (textareaRef.current) {
        adjustHeight();
      }
    }, [adjustHeight]);

    useEffect(() => {
      if (textareaRef.current) {
        adjustHeight();
      }
    }, [value, adjustHeight]);

    return (
      <div className={cn("relative p-4 pb-6", className)}>
        {onFileAttach && (
          <button
            type="button"
            onClick={handleFileAttach}
            className="absolute top-[33px] left-8 h-[20px] w-[20px] bg-zinc-400 hover:bg-zinc-300 transition-all rounded-full p-1 flex items-center justify-center"
            // disabled={disabled}
            disabled
          >
            <Plus className="text-gray-mode-200" />
          </button>
        )}

        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onInput={adjustHeight}
          onKeyDown={handleKeyDown}
          onKeyUp={onKeyUp}
          placeholder={placeholder}
          onTouchEnd={adjustHeight}
          autoFocus={autoFocus}
          rows={1}
          disabled={disabled}
          className={cn(
            "rounded-lg resize-none min-h-[56px] overflow-y-auto w-full max-w-full bg-gray-mode-500 shadow-lg border-zinc-700/30 focus-visible:ring-0 focus-visible:ring-offset-0 text-zinc-300 font-medium text-sm placeholder:text-zinc-500 placeholder:font-semibold",
            inputClassName,
            disabled && "opacity-50 cursor-not-allowed",
            "flex items-center py-[16px]",
            type === "default" && "px-14"
          )}
        />

        {type === "default" && (
          <div className={cn("absolute top-[33px] right-8", emojiClassName)}>
            <EmojiPickerBar
              onSticker={(sticker: Sticker) =>
                onSudmit && onSudmit({ content: "", fileUrl: sticker.imageUrl })
              }
              onChange={(emoji: string) => onChange(`${value}${emoji}`)}
            />
          </div>
        )}
      </div>
    );
  }
);

ChatInputField.displayName = "ChatInputField";
