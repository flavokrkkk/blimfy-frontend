import { useKeyPress } from "@/shared/hooks/useKeyPress";
import { EEventKeys } from "@/shared/libs/utils/eventKeys";
import { XCircle } from "lucide-react";
import { FC, JSX, PropsWithChildren, useEffect } from "react";

interface ISettingLayout {
  activeSubChapter: JSX.Element;
  handleCloseWidget: () => void;
}

export const SettingLayout: FC<ISettingLayout & PropsWithChildren> = ({
  children,
  activeSubChapter,
  handleCloseWidget,
}) => {
  const isKeyPress = useKeyPress([EEventKeys.ESCAPE]);

  useEffect(() => {
    if (isKeyPress) {
      handleCloseWidget();
    }
  }, [isKeyPress]);

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center backdrop-blur-sm">
      <div className="absolute right-1 top-1">
        <button
          className="flex flex-col text-zinc-500 items-center justify-center p-2.5 rounded-none focus:outline-none"
          onClick={handleCloseWidget}
        >
          <XCircle size={40} strokeWidth={1} />
        </button>
      </div>
      <div className="bg-gray-mode-300 rounded-lg w-full h-full overflow-hidden flex">
        <div className="bg-zinc-900 py-4 border-r w-[38vw] border-zinc-700 flex justify-end">
          {children}
        </div>
        <div className="flex-1 px-4 overflow-y-auto">{activeSubChapter}</div>
      </div>
    </div>
  );
};
