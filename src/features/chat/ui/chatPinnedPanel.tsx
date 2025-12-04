import { X } from "lucide-react";

export const ChatPinnedPanel = () => {
  return (
    <div className="bg-gray-mode-600 h-[54px] flex items-center w-full backdrop-blur-sm sticky text-zinc-300 z-10 top-0 border-b border-gray-mode-500/30">
      <div className="px-3  space-y-2 overflow-y-auto scrollbar-thin w-full">
        <div className="relative group cursor-pointer">
          <div className="absolute inset-0 bg-indigo-500 opacity-0 group-active:opacity-10 rounded transition-opacity duration-75 pointer-events-none"></div>

          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 rounded transition-opacity duration-200 pointer-events-none"></div>

          <div className="border-l-2 border-indigo-500 px-2 flex justify-between items-center relative">
            <div className="flex items-start flex-col space-y-2 py-1">
              <h3 className="font-semibold text-[13px] text-indigo-500 leading-3">
                Закрепленное сообщение
              </h3>
              <p className="text-zinc-300 text-sm leading-3">
                Важное обновление: завтра сервер будет на техническом
                обслуживании с 3:00 до 5:00
              </p>
            </div>
            <X className="w-5 h-5 text-zinc-400 cursor-pointer hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};
