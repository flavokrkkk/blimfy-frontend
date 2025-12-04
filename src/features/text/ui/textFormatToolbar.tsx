import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Link,
  EyeOff,
  ArrowLeft,
  Check,
  Palette,
} from "lucide-react";
import { Button } from "@/shared/ui/button";
import { forwardRef, useEffect, useState } from "react";
import { useTextFormatter } from "../hooks/useTextFormater";
import { TypeChatFormSchema } from "@/features/channel/schemes/chatFormShcema";
import { UseFormReturn } from "react-hook-form";
import { cn } from "@/shared";
import { COLOR_PALETTE } from "../libs/colorPallete";

interface TextFormatToolbarProps {
  inputRef: React.RefObject<HTMLTextAreaElement | null>;
  form: UseFormReturn<TypeChatFormSchema>;
}

export const TextFormatToolbar = forwardRef<
  HTMLDivElement,
  TextFormatToolbarProps
>(({ inputRef, form }, ref) => {
  const { formatText, setLinkUrl, linkUrl } = useTextFormatter(inputRef, form);
  const [isLinkPopoverOpen, setIsLinkPopoverOpen] = useState(false);
  const [isColorPopoverOpen, setIsColorPopoverOpen] = useState(false);

  const handleLinkSubmit = (url: string) => {
    formatText("link", url);
    setLinkUrl("");
    setIsLinkPopoverOpen(false);
  };

  const handleColorSubmit = (hex: string) => {
    formatText("color", hex);
    setIsColorPopoverOpen(false);
  };

  useEffect(() => {
    if (isLinkPopoverOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLinkPopoverOpen]);

  return (
    <div
      ref={ref}
      className={cn(
        "absolute -top-10 left-0 bg-gray-mode-600 rounded-lg border border-zinc-700 shadow-lg p-1 flex items-center space-x-1 z-50",
        (isLinkPopoverOpen || isColorPopoverOpen) && " w-[300px]"
      )}
    >
      {!isLinkPopoverOpen && !isColorPopoverOpen && (
        <>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => formatText("bold")}
          >
            <Bold className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => formatText("italic")}
          >
            <Italic className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => formatText("underline")}
          >
            <Underline className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => formatText("strikethrough")}
          >
            <Strikethrough className="h-4 w-4" />
          </Button>

          <div className="h-6 w-px bg-gray-600 mx-1"></div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => formatText("code")}
          >
            <Code className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => formatText("spoiler")}
          >
            <EyeOff className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => setIsLinkPopoverOpen(true)}
          >
            <Link className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
            onClick={() => setIsColorPopoverOpen(true)}
          >
            <Palette className="h-4 w-4" />
          </Button>
        </>
      )}
      {isLinkPopoverOpen && (
        <div className="flex justify-between w-full items-center">
          <div className="flex items-center w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
              onClick={() => setIsLinkPopoverOpen(false)}
            >
              <ArrowLeft />
            </Button>
            <div className="h-6 w-px bg-gray-600 mx-1"></div>
            <input
              placeholder="Введите URL"
              value={linkUrl}
              className="bg-transparent text-sm px-2 py-1 rounded border border-transparent focus:outline-none focus:ring-0"
              onChange={(e) => setLinkUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && linkUrl) {
                  handleLinkSubmit(linkUrl);
                }
              }}
            />
          </div>

          {linkUrl && (
            <>
              <div className="h-6 w-px bg-gray-600 mx-1"></div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
                onClick={() => handleLinkSubmit(linkUrl)}
              >
                <Check className="text-indigo-500" />
              </Button>
            </>
          )}
        </div>
      )}

      {isColorPopoverOpen && (
        <div className="flex w-full items-center">
          <div className="flex items-center">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="h-7 w-7 text-zinc-400 hover:text-zinc-300 hover:bg-gray-mode-200"
              onClick={() => setIsColorPopoverOpen(false)}
            >
              <ArrowLeft />
            </Button>
          </div>
          <div className="h-6 w-px bg-gray-600 mx-1"></div>
          <div className="space-x-2 flex items-center pl-0.5">
            {COLOR_PALETTE.map((color) => (
              <button
                key={color.hex}
                className="w-6 h-6  rounded-full border border-zinc-700 hover:border-zinc-500"
                style={{ backgroundColor: color.hex }}
                onClick={() => handleColorSubmit(color.hex)}
                title={color.name}
                aria-label={`Apply ${color.name} color`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
});
