import { modifyServer } from "@/entities/server/libs/serverService";
import { IServerDto } from "@/entities/server/types/types";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useMutation } from "@tanstack/react-query";

export const useUpdateServer = ({ serverId }: { serverId: string }) => {
  return useMutation<
    IServerDto,
    Error,
    IServerDto,
    {
      previousServers: IServerDto[] | undefined;
      previousCurrentServer: IServerDto | undefined;
    }
  >({
    mutationKey: [ECachedKeys.UPDATED_SERVER, serverId],
    mutationFn: modifyServer,
    onMutate: async (newData) => {
      const previousServers = queryClient.getQueryData<IServerDto[]>([
        ECachedKeys.ALL_SERVERS,
      ]);
      const previousCurrentServer = queryClient.getQueryData<IServerDto>([
        ECachedKeys.CURRENT_SERVER,
        serverId,
      ]);

      queryClient.setQueryData<IServerDto[]>(
        [ECachedKeys.ALL_SERVERS],
        (old = []) =>
          old.map((item) => (item.id === newData.id ? newData : item))
      );

      queryClient.setQueryData([ECachedKeys.CURRENT_SERVER, serverId], newData);

      return { previousServers, previousCurrentServer };
    },
    onError: (_, __, context) => {
      if (context?.previousServers) {
        queryClient.setQueryData(
          [ECachedKeys.ALL_SERVERS],
          context.previousServers
        );
      }
      if (context?.previousCurrentServer) {
        queryClient.setQueryData(
          [ECachedKeys.CURRENT_SERVER, serverId],
          context.previousCurrentServer
        );
      }
    },
  });
};
