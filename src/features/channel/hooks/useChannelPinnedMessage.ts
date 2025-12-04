import { pinChannelMessages } from "@/entities/channel/libs/channelService";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { useMutation } from "@tanstack/react-query";

export const useChannelPinnedMessage = ({
  messageId,
}: {
  messageId: string;
}) => {
  const { mutate, isPending } = useMutation({
    mutationKey: [ECachedKeys.PIN_MESSAGE],
    mutationFn: () => pinChannelMessages({ messageId }),
  });

  return {
    isPending,
    mutate,
  };
};
