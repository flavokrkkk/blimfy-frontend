import { Sticker, StickerPack } from "../libs/stickers";
import { StickerItem } from "./stickerItem";

export const StickersPicker = ({
  packs,
  onStickerSelect,
}: {
  packs: StickerPack[];
  onStickerSelect: (sticker: Sticker) => void;
}) => {
  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col overflow-auto h-full flex-1 gap-2 p-4">
        {packs.map((pack) => (
          <div key={pack.id}>
            <h2 className="font-semibold text-sm">{pack.title}</h2>
            <div className="grid grid-cols-4">
              {pack.stickers.map((sticker) => (
                <StickerItem
                  key={sticker.id}
                  sticker={sticker}
                  onStickerSelect={onStickerSelect}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
