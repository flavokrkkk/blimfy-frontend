import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { createServer } from "@/entities/server/libs/serverService";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/shared";
import { IServerDto } from "@/entities/server/types/types";

export const useCreateServer = () => {
  const { mutate, isPending } = useMutation({
    mutationKey: [ECachedKeys.CREATE_SERVER],
    mutationFn: createServer,
    onSuccess: (newServer) => {
      queryClient.setQueryData<IServerDto[]>(
        [ECachedKeys.ALL_SERVERS],
        (oldServers = []) => [...oldServers, newServer]
      );
    },
  });

  return { mutate, isPending };
};
