import { IInviteDto } from "@/entities/invite/types/types";
import { IMember, IServerDto } from "@/entities/server/types/types";
import { ICurrentUser } from "@/entities/user/types";
import InviteBadge from "@/features/invite/ui/inviteBadge";
import { useActions } from "@/shared/hooks/useActions";
import { useQueryCacheData } from "@/shared/hooks/useQueryCacheData";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { FC, useCallback } from "react";

interface IServerSettingInvites {
  server: IServerDto;
  members?: Array<IMember>;
  currentUser: ICurrentUser;
}
export const ServerSettingInvites: FC<IServerSettingInvites> = ({
  server,
  members,
}) => {
  const invites =
    useQueryCacheData<Array<IInviteDto>>([
      ECachedKeys.SERVER_INVITES,
      server.id,
    ]) ?? [];

  const { setOpen } = useActions();

  const handleGetAuthor = useCallback(
    (authorMemberId: string) => {
      const member = members?.find((m) => m.id === authorMemberId);
      return member;
    },
    [members]
  );
  const handleOpenInviteModal = () =>
    setOpen({ type: EModalVariables.INVITE, data: { server }, isOpen: true });

  return (
    <div className=" text-zinc-300 font-sans">
      <div className="max-w-[750px] space-y-4">
        <h2 className="text-lg font-bold">Приглашения</h2>
        <div className="flex space-x-2 justify-start">
          <button className="flex items-center space-x-1 hover:bg-zinc-800 rounded-lg text-rose-500 text-[13px] p-2 px-4 font-medium bg-gray-mode-200">
            Приостановить приглашения
          </button>
          <button
            className="flex items-center space-x-1 hover:bg-indigo-600 rounded-lg text-zinc-300 text-[13px] p-2 px-4 font-medium bg-indigo-500"
            onClick={handleOpenInviteModal}
          >
            Создать ссылку-приглашение
          </button>
        </div>
        <div className="rounded-lg space-y-3">
          {invites.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              Нет активных приглашений.
            </div>
          ) : (
            invites.map((invite) => (
              <InviteBadge
                key={invite.id}
                invite={invite}
                serverId={server.id}
                handleGetAuthor={handleGetAuthor}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
