import { Hash } from "lucide-react";

export const ServerEmptyChannel = () => {
  return (
    <div className="flex justify-center items-center h-full flex-col space-y-4 p-6">
      <div className="">
        <Hash className="h-16 w-16 text-zinc-500" />
      </div>
      <div className="text-center space-y-2">
        <h2 className="uppercase text-zinc-400 font-semibold tracking-wider text-sm">
          Нет текстовых каналов
        </h2>
        <p className="max-w-sm text-zinc-500 text-sm font-medium">
          Вы оказались в странном месте. У вас нет доступа к текстовым каналам,
          или на этом сервере их нет
        </p>
      </div>
    </div>
  );
};
