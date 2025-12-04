import {
  getAllServerMembers,
  getCurrentMemberByServer,
} from "@/entities/server/libs/serverService";
import { ICurrentUser } from "@/entities/user/types";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useSuspenseQuery } from "@tanstack/react-query";

export const useServerMembers = ({
  serverId,
}: {
  serverId: string;
  currentUser: ICurrentUser | undefined;
}) => {
  const { data: serverMembers, isLoading } = useSuspenseQuery({
    queryKey: [ECachedKeys.SERVER_MEMBERS, serverId],
    queryFn: () => getAllServerMembers({ serverId }),
  });

  useSuspenseQuery({
    queryKey: [ECachedKeys.CURRENT_MEMBER, serverId],
    queryFn: () => getCurrentMemberByServer({ serverId }),
  });

  return {
    isLoading,
    serverMembers,
  };
};
