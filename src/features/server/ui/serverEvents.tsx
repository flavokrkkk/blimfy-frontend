import { Calendar } from "lucide-react";

export const ServerEvents = () => {
  return (
    <>
      <button className="group px-2 py-2 rounded-lg flex items-center gap-x-2 w-full hover:bg-z/10 hover:bg-zinc-700/50 transition-all">
        <Calendar className="w-4 h-4 text-zinc-400" />
        <p className="font-semibold text-sm text-zinc-400 group-hover:text-zinc-300 transition-all">
          Мероприятия
        </p>
      </button>
    </>
  );
};
