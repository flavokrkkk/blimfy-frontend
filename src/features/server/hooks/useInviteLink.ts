import {
  getInviteInfo,
  upsertInvite,
  useInvite,
} from "@/entities/invite/libs/inviteService";
import { IInviteDto } from "@/entities/invite/types/types";
import { IMember } from "@/entities/server/types/types";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { useQueryCacheData } from "@/shared/hooks/useQueryCacheData";
import { useQueryWithSuccess } from "@/shared/hooks/useSuspenseQueryWithSuccess";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import {
  UseMutateFunction,
  useMutation,
  useQuery,
} from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export const useGetInvite = ({
  serverId,
}: {
  serverId: string;
}): {
  inviteId: string | null;
  isPending: boolean;
  updateInviteLink: () => void | UseMutateFunction<
    IInviteDto,
    Error,
    void,
    unknown
  >;
} => {
  const { setUpdateDataWidget } = useActions();
  const selectType = useAppSelector(widgetSelectors.selectType);

  const currentMember = useQueryCacheData<IMember>([
    ECachedKeys.CURRENT_MEMBER,
    serverId,
  ]);

  if (!currentMember)
    return {
      inviteId: null,
      isPending: false,
      updateInviteLink: () => {},
    };

  const inviteDto: IInviteDto = {
    authorMemberId: currentMember.id,
    serverId,
  };

  const { data, isLoading } = useQueryWithSuccess({
    queryKey: [ECachedKeys.CREATE_INVITE, serverId],
    queryFn: () => upsertInvite({ inviteDto }),
    onSuccess: (newInvite) => {
      queryClient.setQueryData(
        [ECachedKeys.SERVER_INVITES, serverId],
        (oldData: Array<IInviteDto> = []) => {
          const filteredData = oldData.filter(
            (invite) => invite.id !== newInvite.id
          );
          return [...filteredData, newInvite];
        }
      );

      if (selectType === EWidgetVariables.SERVER_SETTING) {
        setUpdateDataWidget({
          type: EWidgetVariables.SERVER_SETTING,
          data: {
            invites: queryClient.getQueryData([
              ECachedKeys.SERVER_INVITES,
              serverId,
            ]),
          },
        });
      }
    },
    retry: false,
  });

  const { mutate: updateInviteLink, isPending } = useMutation({
    mutationKey: [ECachedKeys.UPDATE_INVITE, serverId],
    mutationFn: () => upsertInvite({ inviteDto }),
    onSuccess: (newInvite) => {
      queryClient.setQueriesData(
        { queryKey: [ECachedKeys.SERVER_INVITES, serverId] },
        (oldData: Array<IInviteDto> = []) => {
          const filteredData = oldData.filter(
            (invite) => invite.id !== newInvite.id
          );
          return [...filteredData, newInvite];
        }
      );

      queryClient.setQueryData(
        [ECachedKeys.CREATE_INVITE, serverId],
        newInvite
      );

      if (selectType === EWidgetVariables.SERVER_SETTING) {
        setUpdateDataWidget({
          type: EWidgetVariables.SERVER_SETTING,
          data: {
            invites: queryClient.getQueryData([
              ECachedKeys.SERVER_INVITES,
              serverId,
            ]),
          },
        });
      }
    },
    onError: (error) => {
      console.error("Failed to update invite:", error);
    },
  });

  if (!data || !data.id) {
    return {
      inviteId: null,
      isPending: false,
      updateInviteLink: () => {},
    };
  }
  return {
    inviteId: data.id,
    isPending: isLoading || isPending,
    updateInviteLink,
  };
};

export const useAcceptInvite = ({
  inviteId,
  serverId,
}: {
  inviteId: string;
  serverId: string;
}) => {
  const navigate = useNavigate();

  const {
    mutate: acceptInvite,
    isPending,
    isError,
    error,
  } = useMutation({
    mutationKey: [ECachedKeys.ACCEPT_INVITE, inviteId],
    mutationFn: () => useInvite({ inviteId }),
    onSuccess: () => {
      navigate(`/${ERouteNames.CHANNELS_ROUTE}/${serverId}`);
      queryClient.invalidateQueries({
        queryKey: [ECachedKeys.ALL_SERVERS],
      });
    },

    retry: false,
  });

  return {
    isPending,
    isError,
    error,
    acceptInvite,
  };
};

export const useInviteInfo = ({ inviteId }: { inviteId: string }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: [ECachedKeys.INVITE_INFO, inviteId],
    queryFn: () => getInviteInfo({ inviteId }),
  });

  return {
    data,
    error,
    isLoading,
  };
};
