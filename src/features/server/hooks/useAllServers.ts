import { getAllServers } from "@/entities/server/libs/serverService";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useQuery } from "@tanstack/react-query";

export const useAllServers = () => {
  useQuery({
    queryKey: [ECachedKeys.ALL_SERVERS],
    queryFn: getAllServers,
  });
};
