import { useActions } from "@/shared/hooks/useActions";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import TooltipAction from "@/shared/ui/tooltipAction";
import { Plus } from "lucide-react";

export const ServerAddAction = () => {
  const { setOpen } = useActions();

  const handleOpenModal = () => {
    setOpen({ isOpen: true, type: EModalVariables.CREATE_SERVER });
  };
  return (
    <div>
      <TooltipAction side="right" align="center" label="Добавить сервер">
        <button className="group flex items-center" onClick={handleOpenModal}>
          <div className="flex mx-3 h-[48px] w-[48px] rounded-[24px] group-hover:rounded-[16px] transition-all overflow-hidden items-center justify-center bg-gray-mode-500 group-hover:bg-emerald-500">
            <Plus
              className="group-hover:text-white transition text-emerald-500"
              size={25}
            />
          </div>
        </button>
      </TooltipAction>
    </div>
  );
};
