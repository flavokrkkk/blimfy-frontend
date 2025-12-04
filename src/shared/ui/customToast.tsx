import { FC } from "react";

interface ICustomToastProps {
  message: string;
  onReset: () => void;
  onDismiss: () => void;
}
export const CustomToast: FC<ICustomToastProps> = ({
  message,
  onDismiss,
  onReset,
}) => {
  return (
    <div className="bg-gray-mode-200 text-zinc-300 border-zinc-700 shadow-md rounded-lg p-3.5 flex items-center justify-between w-full min-w-[650px]">
      <div className="flex items-center gap-3">
        <span className="text-zinc-300 font-medium">{message}</span>
      </div>
      <div className="flex gap-4">
        <button
          className="text-indigo-500 font-medium text-sm bg-transparent border-none cursor-pointer hover:text-indigo-600 transition-colors"
          onClick={onReset}
        >
          Сброс
        </button>
        <button
          className="text-sm border border-green-600 rounded-lg px-4 py-1 bg-green-600 text-white hover:bg-green-700 transition-colors"
          onClick={onDismiss}
        >
          Сохранить изменения
        </button>
      </div>
    </div>
  );
};
