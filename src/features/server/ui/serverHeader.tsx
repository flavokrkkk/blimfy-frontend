import { ChevronDown } from "lucide-react";
import { FC } from "react";
import { ServerActionsPanel } from "./serverActionsPanel";
import clsx from "clsx";
import { useServerActions } from "../hooks/useServerActions";
import { IServerDto } from "@/entities/server/types/types";
import { EMemberRole } from "@/shared/libs/utils/memberVariables";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdownMenu";
import { ICurrentUser } from "@/entities/user/types";

interface IServerHeader {
  server: IServerDto;
  role: EMemberRole;
  currentUser: ICurrentUser;
}

export const ServerHeader: FC<IServerHeader> = ({
  role,
  server,
  currentUser,
}) => {
  const isAdmin = role === EMemberRole.ADMIN;
  const isModerator = isAdmin || role === EMemberRole.MODERATOR;

  const {
    handleOpenEditModal,
    handleOpenInviteModal,
    handleOpenLeaveServerModal,
    handleOpenDeleteServerModal,
    handleOpenCreateChannelModal,
  } = useServerActions({ server, currentUser });

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="focus:outline-none" asChild>
        <button
          className={clsx(
            "w-full font-semibold px-4 flex items-center h-11 border-neutral-800 border-b hover:bg-zinc-700/50 transition text-zinc-300",
            "data-[state=open]:[&>svg]:rotate-180"
          )}
        >
          {server.name}
          <ChevronDown className="h-5 w-5 ml-auto transition-transform duration-200" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 text-xs font-medium text-neutral-400 space-y-[3px] bg-gray-mode-300 rounded-lg">
        <ServerActionsPanel
          isAdmin={isAdmin}
          isModerator={isModerator}
          onEditServer={handleOpenEditModal}
          onInvitePeople={handleOpenInviteModal}
          onLeaveServer={handleOpenLeaveServerModal}
          onDeleteServer={handleOpenDeleteServerModal}
          onCreateChannel={handleOpenCreateChannelModal}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
