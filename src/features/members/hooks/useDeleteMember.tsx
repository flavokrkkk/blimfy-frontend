import { deleteMember } from "@/entities/server/libs/serverService";
import { IMember } from "@/entities/server/types/types";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { useMutation } from "@tanstack/react-query";

export const useDeleteMember = ({ serverId }: { serverId: string }) => {
  const { setUpdateDataWidget } = useActions();

  const { mutate } = useMutation({
    mutationKey: [ECachedKeys.DELETE_MEMBER, serverId],
    mutationFn: ({ memberId }: { memberId: string }) =>
      deleteMember({ serverId, memberId }),
    onMutate: (data) => {
      queryClient.setQueryData(
        [ECachedKeys.SERVER_MEMBERS, serverId],
        (oldData: Array<IMember>) =>
          oldData.filter((member) => member.id !== data.memberId)
      );
    },

    onSuccess: () => {
      const members = queryClient.getQueryData([
        ECachedKeys.SERVER_MEMBERS,
        serverId,
      ]);

      setUpdateDataWidget({
        type: EWidgetVariables.SERVER_SETTING,
        data: { members },
      });
    },
  });

  return {
    mutate,
  };
};
