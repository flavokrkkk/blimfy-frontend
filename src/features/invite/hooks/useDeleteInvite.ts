import { deleteInvite } from "@/entities/invite/libs/inviteService";
import { IInviteDto } from "@/entities/invite/types/types";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { useMutation } from "@tanstack/react-query";

export const useDeleteInvite = ({
  inviteId,
  serverId,
}: {
  inviteId: string;
  serverId: string;
}) => {
  const { setUpdateDataWidget } = useActions();

  return useMutation({
    mutationKey: [ECachedKeys.DELETE_INVITE],
    mutationFn: () => deleteInvite({ inviteId }),
    onMutate: () => {
      queryClient.setQueryData(
        [ECachedKeys.SERVER_INVITES, serverId],
        (oldData: Array<IInviteDto>) =>
          oldData.filter((invite) => invite.id !== inviteId)
      );
    },

    onSuccess: () => {
      const invites = queryClient.getQueryData([
        ECachedKeys.SERVER_INVITES,
        serverId,
      ]);

      setUpdateDataWidget({
        type: EWidgetVariables.SERVER_SETTING,
        data: { invites },
      });
    },
  });
};
