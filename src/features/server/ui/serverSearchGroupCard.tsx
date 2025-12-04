import React, { FC } from "react";
import { IChannelSearch } from "../types/types";
import { cn } from "@/shared";
import { CommandItem } from "@/shared/ui/command";

interface IServerSearchGroupCard {
  id: string;
  type: IChannelSearch["type"];
  name: string;
  icon: React.ReactNode;
  handleNavigateToSelect: (params: {
    id: string;
    type: IChannelSearch["type"];
  }) => void;
}

export const ServerSearchGroupCard: FC<IServerSearchGroupCard> = ({
  id,
  name,
  type,
  icon,
  handleNavigateToSelect,
}) => {
  const handleRoute = () => handleNavigateToSelect({ id, type });

  return (
    <CommandItem
      key={id}
      onSelect={handleRoute}
      className={cn(
        "flex items-center gap-3 px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-200",
        "text-zinc-200 hover:text-white",
        "data-[selected=true]:bg-indigo-400/20 data-[selected=true]:text-white"
      )}
    >
      <span
        className={cn(
          "text-zinc-400 group-hover:text-indigo-300 transition-colors duration-200"
        )}
      >
        {icon}
      </span>
      <span className="text-sm font-medium">{name}</span>
    </CommandItem>
  );
};
