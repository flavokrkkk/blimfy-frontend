import { FC } from "react";
import { LogOut, PlusCircle, Settings, Trash, UserPlus } from "lucide-react";
import {
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/shared/ui/dropdownMenu";

interface IServerActionsPanel {
  isModerator: boolean;
  isAdmin: boolean;
  onInvitePeople: () => void;
  onEditServer: () => void;
  onLeaveServer: () => void;
  onDeleteServer: () => void;
  onCreateChannel: () => void;
}

export const ServerActionsPanel: FC<IServerActionsPanel> = ({
  isAdmin,
  isModerator,
  onEditServer,
  onLeaveServer,
  onInvitePeople,
  onDeleteServer,
  onCreateChannel,
}) => {
  return (
    <>
      {isModerator && (
        <DropdownMenuItem
          className="px-3 py-2.5 text-[13px] cursor-pointer"
          onClick={onInvitePeople}
        >
          Пригласить людей
          <UserPlus className="h-4 w-4 ml-auto" />
        </DropdownMenuItem>
      )}

      {isAdmin && (
        <DropdownMenuItem
          className="px-3 py-2.5 text-[13px] cursor-pointer"
          onClick={onEditServer}
        >
          Настройки сервера
          <Settings className="h-4 w-4 ml-auto" />
        </DropdownMenuItem>
      )}

      {isModerator && (
        <DropdownMenuItem
          className="px-3 py-2.5 text-[13px] cursor-pointer"
          onClick={onCreateChannel}
        >
          Создать канал
          <PlusCircle className="h-4 w-4 ml-auto" />
        </DropdownMenuItem>
      )}
      {isModerator && <DropdownMenuSeparator />}
      {isAdmin && (
        <DropdownMenuItem
          className="text-rose-600 focus:text-rose-600 px-3 py-2.5 text-[13px] cursor-pointer"
          onClick={onDeleteServer}
        >
          Удалить сервер
          <Trash className="h-4 w-4 ml-auto" />
        </DropdownMenuItem>
      )}
      {!isAdmin && (
        <DropdownMenuItem
          className="text-rose-500 focus:text-rose-600 px-3 py-2.5 text-[13px] cursor-pointer"
          onClick={onLeaveServer}
        >
          Покинуть сервер
          <LogOut className="h-4 w-4 ml-auto" />
        </DropdownMenuItem>
      )}
    </>
  );
};
