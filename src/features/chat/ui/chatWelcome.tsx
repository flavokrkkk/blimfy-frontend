import { Hash } from "lucide-react";
import { FC, JSX } from "react";

interface IChatWelcome {
  type: "channel" | "conversation";
  name: string;
  icon?: JSX.Element;
}

export const ChatWelcome: FC<IChatWelcome> = ({ name, type, icon }) => {
  return (
    <div className="space-y-2 px-4 mb-4 mt-6">
      {type === "channel" && (
        <div className="h-[75px] w-[75px] rounded-full bg-zinc-700 flex items-center justify-center">
          {icon && icon}
          {!icon && <Hash className="h-12 w-12 text-white" />}
        </div>
      )}
      <p className="text-xl md:text-3xl font-bold">
        {type === "channel" && "Добро пожаловать на канал #"}
        {name}
      </p>
      <p className="text-zinc-400 text-sm font-semibold">
        {type === "channel"
          ? `Это начало канала #${name}.`
          : `Это начало вашего диалога с ${name}`}
      </p>
    </div>
  );
};
