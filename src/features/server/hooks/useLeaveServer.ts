import { IServerDto } from "@/entities/server/types/types";
import { leaveServer } from "@/entities/user/libs/userService";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export const useLeaveServer = ({ serverId }: { serverId: string }) => {
  const { toggleModal } = useActions();
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationKey: ["leave-server"],
    mutationFn: leaveServer,
    onSuccess: () => {
      queryClient.setQueryData<IServerDto[]>(
        [ECachedKeys.ALL_SERVERS],
        (oldServers = []) =>
          oldServers.filter((server) => server.id !== serverId)
      );
      toggleModal(false);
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
    mutate,
  };
};
