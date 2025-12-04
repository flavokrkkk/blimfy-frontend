import { deleteServerById } from "@/entities/server/libs/serverService";
import { IServerDto } from "@/entities/server/types/types";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export const useDeleteServer = ({ serverId }: { serverId: string }) => {
  const navigate = useNavigate();
  const isOpenWidget = useAppSelector(widgetSelectors.isOpen);
  const { toggleModal, toggleWidget } = useActions();

  const { mutate, isPending } = useMutation({
    mutationKey: [ECachedKeys.DELETE_SERVER],
    mutationFn: deleteServerById,
    onSuccess: () => {
      queryClient.setQueryData<IServerDto[]>(
        [ECachedKeys.ALL_SERVERS],
        (oldServers = []) =>
          oldServers.filter((server) => server.id !== serverId)
      );
      toggleModal(false);
      if (isOpenWidget) {
        toggleWidget(false);
      }
      navigate(
        `/${ERouteNames.CHANNELS_ROUTE}/${ERouteNames.ME_ROUTE}/${ERouteNames.FRIEND_ROUTE}`,
        {
          replace: true,
        }
      );
    },
  });

  return {
    isPending,
    deleteServer: mutate,
  };
};
