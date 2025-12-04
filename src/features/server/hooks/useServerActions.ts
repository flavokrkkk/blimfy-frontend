import { IInviteDto } from "@/entities/invite/types/types";
import { IMember, IServerDto } from "@/entities/server/types/types";
import { ICurrentUser } from "@/entities/user/types";
import { useActions } from "@/shared/hooks/useActions";
import { useQueryCacheData } from "@/shared/hooks/useQueryCacheData";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { EModalVariables } from "@/shared/libs/utils/modalVariables";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { useCallback } from "react";

export const useServerActions = ({
  server,
  currentUser,
}: {
  server: IServerDto;
  currentUser: ICurrentUser;
}) => {
  const { setOpen, setOpenWidget } = useActions();

  const members = useQueryCacheData<Array<IMember>>([
    ECachedKeys.SERVER_MEMBERS,
    server.id,
  ]);

  const invites = useQueryCacheData<Array<IInviteDto>>([
    ECachedKeys.SERVER_INVITES,
    server.id,
  ]);

  const handleOpenInviteModal = useCallback(
    () =>
      setOpen({ type: EModalVariables.INVITE, data: { server }, isOpen: true }),
    [server]
  );

  const handleOpenEditModal = useCallback(
    () =>
      setOpenWidget({
        type: EWidgetVariables.SERVER_SETTING,
        data: { server, members, invites, currentUser },
        isOpen: true,
      }),
    [server]
  );

  const handleOpenCreateChannelModal = useCallback(
    () =>
      setOpen({
        type: EModalVariables.CREATE_CHANNEL,
        isOpen: true,
        data: { server },
      }),
    [server]
  );
  const handleOpenLeaveServerModal = useCallback(
    () =>
      setOpen({
        type: EModalVariables.LEAVE_SERVER,
        data: { server },
        isOpen: true,
      }),
    [server]
  );

  const handleOpenDeleteServerModal = useCallback(
    () =>
      setOpen({
        type: EModalVariables.DELETE_SERVER,
        data: { server },
        isOpen: true,
      }),
    [server]
  );

  return {
    handleOpenInviteModal,
    handleOpenEditModal,
    handleOpenCreateChannelModal,
    handleOpenLeaveServerModal,
    handleOpenDeleteServerModal,
  };
};
