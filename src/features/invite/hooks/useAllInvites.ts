import { getAllInvitesServer } from "@/entities/server/libs/serverService";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useQuery } from "@tanstack/react-query";

export const useAllInvites = ({ serverId }: { serverId: string }) => {
  const { data } = useQuery({
    queryKey: [ECachedKeys.SERVER_INVITES, serverId],
    queryFn: () => getAllInvitesServer({ serverId }),
    retry: false,
  });

  return {
    serverInvites: data,
  };
};
