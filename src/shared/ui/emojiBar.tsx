import {
  type EmojiPickerListCategoryHeaderProps,
  type EmojiPickerListEmojiProps,
  type EmojiPickerListRowProps,
  EmojiPicker as EmojiPickerPrimitive,
} from "frimousse";
import { GiftIcon, Loader2, SearchIcon, Smile, Sticker } from "lucide-react";
import * as React from "react";
import { cn } from "../libs";
import {
  Sticker as StickerType,
  StickerPack,
} from "@/features/emoji/libs/stickers";
import { StickersPicker } from "@/features/emoji/ui/stickersPicker";

interface EmojiCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export type PickerTab = "emoji" | "stickers" | "gifs";

interface EmojiPickerProps
  extends React.ComponentProps<typeof EmojiPickerPrimitive.Root> {
  activeTab?: PickerTab;
  onTabChange?: (tab: PickerTab) => void;
}

function EmojiPicker({
  className,
  activeTab = "emoji",
  onTabChange,
  ...props
}: EmojiPickerProps) {
  return (
    <EmojiPickerPrimitive.Root
      className={cn(
        "bg-[#27272b] text-[#dcddde] shadow-lg flex flex-col",
        "w-[462px] h-[400px] rounded-lg overflow-hidden border border-[#202225]",
        className
      )}
      data-slot="emoji-picker"
      {...props}
    />
  );
}

interface EmojiPickerSearchProps
  extends React.ComponentProps<typeof EmojiPickerPrimitive.Search> {
  activeTab: PickerTab;
  onTabChange: (tab: PickerTab) => void;
}

function EmojiPickerSearch({
  className,
  activeTab,
  onTabChange,
  ...props
}: EmojiPickerSearchProps) {
  return (
    <div className={cn("px-4 pt-4 pb-3 flex gap-2 flex-col", className)}>
      <div className="bg-gray-mode-500 border border-gray-mode-200 rounded-lg flex items-center px-3 py-2 flex-1">
        <SearchIcon className="size-4 text-[#72767d] mr-2" />
        <EmojiPickerPrimitive.Search
          className={cn(
            "bg-transparent border-none outline-none w-full text-[#dcddde]",
            "placeholder:text-[#72767d] text-sm"
          )}
          placeholder={
            activeTab === "emoji"
              ? "Search emojis"
              : activeTab === "stickers"
              ? "Search stickers"
              : "Search GIFs"
          }
          {...props}
        />
      </div>
      <div className="flex rounded-lg w-full text-[13px] space-x-1">
        <button
          onClick={() => onTabChange("gifs")}
          className={cn(
            "px-3 py-1 w-full font-semibold rounded-md hover:bg-zinc-700",
            activeTab === "gifs" ? "bg-zinc-700 text-white" : "text-zinc-400"
          )}
        >
          <span className="flex justify-center items-center space-x-1">
            <GiftIcon className="w-4 h-4" />
            <span>Гифки</span>
          </span>
        </button>
        <button
          onClick={() => onTabChange("stickers")}
          className={cn(
            "px-3 py-1 w-full rounded-md font-semibold hover:bg-zinc-700",
            activeTab === "stickers"
              ? "bg-zinc-700 text-white"
              : "text-zinc-400"
          )}
        >
          <span className="flex justify-center items-center space-x-1">
            <Sticker className="w-4 h-4" />
            <span>Стикеры</span>
          </span>
        </button>
        <button
          onClick={() => onTabChange("emoji")}
          className={cn(
            "px-3 py-1 w-full rounded-md font-semibold hover:bg-zinc-700",
            activeTab === "emoji" ? "bg-zinc-700 text-white" : "text-zinc-400"
          )}
        >
          <span className="flex justify-center items-center space-x-1">
            <Smile className="w-4 h-4" />
            <span>Эмодзи</span>
          </span>
        </button>
      </div>
    </div>
  );
}

function EmojiPickerRow({ children, ...props }: EmojiPickerListRowProps) {
  return (
    <div
      {...props}
      className="flex px-4 gap-3 scroll-my-1"
      data-slot="emoji-picker-row"
    >
      {children}
    </div>
  );
}

function EmojiPickerEmoji({
  emoji,
  className,
  ...props
}: EmojiPickerListEmojiProps) {
  return (
    <button
      {...props}
      className={cn(
        "flex size-8 items-center justify-center rounded-md text-[28px]",
        "hover:bg-[#3e4248] transition-colors",
        "data-[active]:bg-[#4e5058]",
        className
      )}
      data-slot="emoji-picker-emoji"
    >
      {emoji.emoji}
    </button>
  );
}

function EmojiPickerCategoryHeader({
  category,
  ...props
}: EmojiPickerListCategoryHeaderProps) {
  return (
    <div
      {...props}
      className={cn(
        "text-[#b9bbbe] px-4 pt-2 pb-2 text-xs font-semibold",
        "sticky top-0 bg-[#27272b] z-10"
      )}
      data-slot="emoji-picker-category-header"
      id={`category-${category.label}`}
    >
      {category.label}
    </div>
  );
}

interface EmojiPickerContentProps
  extends React.ComponentProps<typeof EmojiPickerPrimitive.Viewport> {
  categories: EmojiCategory[];
  activeTab: PickerTab;
  stickerPacks: StickerPack[];
  onStickerSelect: (sticker: StickerType) => void;
}

function EmojiPickerContent({
  className,
  categories,
  activeTab,
  stickerPacks = [],
  onStickerSelect,
  ...props
}: EmojiPickerContentProps) {
  if (activeTab === "stickers") {
    return (
      <EmojiPickerPrimitive.Viewport>
        <StickersPicker
          packs={stickerPacks}
          onStickerSelect={onStickerSelect}
        />
      </EmojiPickerPrimitive.Viewport>
    );
  }

  if (activeTab === "gifs") {
    return (
      <div className="text-center p-4">
        <GiftIcon className="w-12 h-12 mx-auto mb-2" />
        <p>GIFs section coming soon</p>
      </div>
    );
  }
  if (activeTab === "emoji") {
    return (
      <div className="flex flex-1 overflow-hidden relative border-t border-gray-mode-200">
        <EmojiPickerPrimitive.Viewport
          className={cn(
            "flex-1 overflow-y-auto custom-scrollbar pl-11 pb-12",
            className
          )}
          data-slot="emoji-picker-viewport"
          {...props}
        >
          <EmojiPickerPrimitive.Loading
            className="absolute inset-0 flex items-center justify-center text-[#72767d]"
            data-slot="emoji-picker-loading"
          >
            <Loader2 className="size-4 animate-spin" />
          </EmojiPickerPrimitive.Loading>
          <EmojiPickerPrimitive.Empty
            className="absolute inset-0 flex items-center justify-center text-[#72767d] text-sm"
            data-slot="emoji-picker-empty"
          >
            No emoji found
          </EmojiPickerPrimitive.Empty>
          <EmojiPickerPrimitive.List
            className="pb-2"
            components={{
              Row: EmojiPickerRow,
              Emoji: EmojiPickerEmoji,
              CategoryHeader: EmojiPickerCategoryHeader,
            }}
            data-slot="emoji-picker-list"
          />
        </EmojiPickerPrimitive.Viewport>

        <div className="absolute top-0 left-0 space-y-1.5 h-full overflow-auto bg-gray-mode-500 w-12 flex flex-col items-center py-1 backdrop-blur-sm border-none overflow-y-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              className="px-1.5 rounded-md hover:bg-[#3e4248] transition-colors text-2xl"
              onClick={() => {
                const element = document.getElementById(
                  `category-${category.label}`
                );
                element?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              title={category.label}
            >
              {category.icon}
            </button>
          ))}
        </div>
      </div>
    );
  }
}
function EmojiPickerFooter({
  className,
  activeTab,
  ...props
}: React.ComponentProps<"div"> & { activeTab: PickerTab }) {
  if (activeTab !== "emoji") return null;
  return (
    <div
      className={cn(
        "bg-gray-mode-500 px-4 py-3 flex items-center absolute bottom-0 left-12 border-white right-0",
        className
      )}
      data-slot="emoji-picker-footer"
      {...props}
    >
      <EmojiPickerPrimitive.ActiveEmoji>
        {({ emoji }) =>
          emoji ? (
            <>
              <div className="flex size-6 items-center justify-center text-lg mr-2">
                {emoji.emoji}
              </div>
              <span className="text-[#dcddde] text-sm font-medium">
                :{emoji.label}:
              </span>
            </>
          ) : (
            <span className="text-[#72767d] text-sm">Select an emoji</span>
          )
        }
      </EmojiPickerPrimitive.ActiveEmoji>
    </div>
  );
}

export {
  EmojiPicker,
  EmojiPickerSearch,
  EmojiPickerContent,
  EmojiPickerFooter,
};
