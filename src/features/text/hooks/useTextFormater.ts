import { TypeChatFormSchema } from "@/features/channel/schemes/chatFormShcema";
import { useState } from "react";
import { UseFormReturn } from "react-hook-form";

type FormatType =
  | "bold"
  | "italic"
  | "underline"
  | "strikethrough"
  | "code"
  | "link"
  | "spoiler"
  | "color";

export const useTextFormatter = (
  inputRef: React.RefObject<HTMLTextAreaElement | null>,
  form: UseFormReturn<TypeChatFormSchema>
) => {
  const [linkUrl, setLinkUrl] = useState("");

  const formatText = (type: FormatType, customText?: string) => {
    if (!inputRef.current) return;

    const textarea = inputRef.current;
    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;
    const selectedText = textarea.value.substring(start, end);
    let formattedText = "";

    switch (type) {
      case "bold":
        formattedText = `**${selectedText || "текст"}**`;
        break;
      case "italic":
        formattedText = `_${selectedText || "текст"}_`;
        break;
      case "underline":
        formattedText = `<u>${selectedText || "текст"}</u>`;
        break;
      case "strikethrough":
        formattedText = `~~${selectedText || "текст"}~~`;
        break;
      case "code":
        formattedText = `\`${selectedText || "код"}\``;
        break;
      case "link":
        const url = customText || linkUrl;
        formattedText = `[${selectedText || "ссылка"}](${url})`;
        break;
      case "spoiler":
        formattedText = `||${selectedText || "спойлер"}||`;
        break;
      case "color":
        formattedText = `<span style="color: ${customText}">${
          selectedText || "текст"
        }</span>`;
        break;
      default:
        formattedText = selectedText;
    }

    const newValue =
      textarea.value.substring(0, start) +
      formattedText +
      textarea.value.substring(end);

    form.setValue("content", newValue, { shouldDirty: true });

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(
        start + formattedText.length,
        start + formattedText.length
      );
    }, 0);

    if (type === "link") setLinkUrl("");
  };

  return { formatText, setLinkUrl, linkUrl };
};
