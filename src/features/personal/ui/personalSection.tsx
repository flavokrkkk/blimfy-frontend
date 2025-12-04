import { Label } from "@/shared/ui/label";
import TooltipAction from "@/shared/ui/tooltipAction";
import { Plus } from "lucide-react";
import { FC } from "react";

interface IPersonalSection {
  label: string;
  sectionType?: "add-conversation";
}

export const PersonalSection: FC<IPersonalSection> = ({
  label,
  sectionType,
}) => {
  return (
    <div className="flex items-center justify-between py-2 px-2">
      <Label className="text-xs uppercase font-semibold text-zinc-400">
        {label}
      </Label>
      {sectionType === "add-conversation" && (
        <TooltipAction label="Создать ЛС" side="top">
          <button className="text-zinc-400 hover:text-zinc-300 transition">
            <Plus className="h-4 w-4" />
          </button>
        </TooltipAction>
      )}
    </div>
  );
};
