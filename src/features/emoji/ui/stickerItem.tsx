import { Sticker } from "../libs/stickers";

export const StickerItem = ({
  sticker,
  onStickerSelect,
}: {
  sticker: Sticker;
  onStickerSelect: (sticker: Sticker) => void;
}) => {
  const handleSelectSticker = () => onStickerSelect(sticker);

  return (
    <button
      className="flex flex-col items-center p-2 rounded-md hover:bg-[#3e4248] transition-colors"
      onClick={handleSelectSticker}
    >
      <img
        src={sticker.imageUrl}
        alt={sticker.emoji}
        className="w-16 h-16 object-contain"
        draggable="false"
      />
    </button>
  );
};
