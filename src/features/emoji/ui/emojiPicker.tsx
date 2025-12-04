import {
  EmojiPicker,
  EmojiPickerContent,
  EmojiPickerFooter,
  EmojiPickerSearch,
  PickerTab,
} from "@/shared/ui/emojiBar";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { FC, useEffect, useState } from "react";
import { emojiCategories } from "../libs/emojiCategory";
import { Icon } from "@/shared/ui/icon/ui/icon";
import { IconTypes } from "@/shared/ui/icon/lib/icon";
import { cn } from "@/shared";
import { emojis } from "../libs/changeInputSmile";
import { customStickerPacks, Sticker } from "../libs/stickers";

interface IEmojiPicker {
  onChange: (value: string) => void;
  onSticker: (sticker: Sticker) => void;
}
export const EmojiPickerBar: FC<IEmojiPicker> = ({ onChange, onSticker }) => {
  const [activeTab, setActiveTab] = useState<PickerTab>("emoji");
  const [currentEmoji, setCurrentEmoji] = useState(
    <Icon type={IconTypes.SMILE_FACE} />
  );
  const [isHovered, setIsHovered] = useState(false);

  const handleChangeEmoji = (emoji: string) => onChange(emoji);

  const handleIsHover = () => setIsHovered(true);
  const handleIsNoneHover = () => setIsHovered(false);

  const getRandomEmoji = () => {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    return emojis[randomIndex];
  };

  useEffect(() => {
    if (isHovered) {
      setCurrentEmoji(getRandomEmoji());
    }
  }, [isHovered]);

  return (
    <Popover>
      <PopoverTrigger
        onMouseEnter={handleIsHover}
        onMouseLeave={handleIsNoneHover}
      >
        <span className={cn(isHovered ? "text-yellow-300" : "text-zinc-400")}>
          {currentEmoji}
        </span>
      </PopoverTrigger>
      <PopoverContent
        side="right"
        sideOffset={40}
        className="bg-transparent border-none shadow-none drop-shadow-none mb-[70px] mr-[118px]"
      >
        <EmojiPicker
          className="h-[415px] rounded-lg border shadow-md relative"
          onEmojiSelect={({ emoji }) => handleChangeEmoji(emoji)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          <EmojiPickerSearch activeTab={activeTab} onTabChange={setActiveTab} />
          <EmojiPickerContent
            stickerPacks={customStickerPacks}
            categories={emojiCategories}
            activeTab={activeTab}
            onStickerSelect={onSticker}
          />
          <EmojiPickerFooter activeTab={activeTab} />
        </EmojiPicker>
      </PopoverContent>
    </Popover>
  );
};
