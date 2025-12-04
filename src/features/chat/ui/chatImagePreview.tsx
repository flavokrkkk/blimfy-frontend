import { Palette } from "lucide-react";
import { FC } from "react";

interface IChatImagePreview {
  fileUrl: string;
  content: string;
  onRemove: () => void;
}

export const ChatImagePreview: FC<IChatImagePreview> = ({
  content,
  fileUrl,
}) => {
  return (
    <div className="relative flex items-center justify-between p-2 bg-gray-mode-500 rounded-t-lg border border-zinc-700/30 group">
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative flex-shrink-0 ">
          <img
            src={fileUrl}
            alt="Прикрепленное изображение"
            className="h-10 w-10 object-cover rounded-md border border-zinc-700/30 transition-all duration-200 hover:brightness-75"
          />
          <div className="absolute inset-0 bg-black/40 rounded-md opacity-0 hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
            <Palette className="h-4 w-4 text-white/90 hover:text-white transform hover:scale-110 transition-transform" />
          </div>
        </div>
        <div className="min-w-0 max-w-full">
          <p className="text-xs font-medium text-indigo-400 truncate w-full">
            Редактирование
          </p>
          <p className="text-xs text-zinc-400 overflow-hidden text-ellipsis line-clamp-1 break-all">
            {content || <span className="italic">Добавьте описание...</span>}
          </p>
        </div>
      </div>

      {/* <button
        type="button"
        onClick={onRemove}
        className="p-1 rounded-full hover:bg-zinc-700/50 transition-colors"
      >
        <X className="h-4 w-4 text-zinc-400 hover:text-zinc-200" />
      </button> */}
    </div>
  );
};
