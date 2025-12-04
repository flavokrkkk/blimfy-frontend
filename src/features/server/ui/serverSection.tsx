import { IServerDto } from "@/entities/server/types/types";
import { useActions } from "@/shared/hooks/useActions";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { Label } from "@/shared/ui/label";
import TooltipAction from "@/shared/ui/tooltipAction";
import { Plus } from "lucide-react";
import { FC } from "react";

interface IServerSection {
  label: string;
  role?: string;
  sectionType?: "channels";
  channelType?: EChannelType;
  server: IServerDto;
}

export const ServerSection: FC<IServerSection> = ({
  label,
  server,
  channelType,
}) => {
  const { setOpen } = useActions();

  const handleOpenCreateChannel = () => {
    setOpen({
      type: EModalVariables.CREATE_CHANNEL,
      data: { server, channelType: channelType },
      isOpen: true,
    });
  };

  return (
    <div className="flex items-center justify-between py-2 px-2">
      <Label className="text-xs uppercase font-semibold text-zinc-400">
        {label}
      </Label>
      <TooltipAction label="Создать канал" side="top">
        <button
          className="text-zinc-400 hover:text-zinc-300 transition"
          onClick={handleOpenCreateChannel}
        >
          <Plus className="h-4 w-4" />
        </button>
      </TooltipAction>
    </div>
  );
};
