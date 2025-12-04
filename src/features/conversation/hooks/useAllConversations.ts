import { getAllDmChannels } from "@/entities/dm-channels/libs/dmChannelService";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useQuery } from "@tanstack/react-query";

export const useAllConversations = () => {
  return useQuery({
    queryKey: [ECachedKeys.ALL_DM_CHANNELS],
    queryFn: getAllDmChannels,
  });
};
