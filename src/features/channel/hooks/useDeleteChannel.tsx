import { deleteChannel } from "@/entities/channel/libs/channelService";
import { IChannel } from "@/entities/channel/types/types";
import { widgetSelectors } from "@/entities/widget/model/store/widgetSlice";
import { queryClient } from "@/shared";
import { useActions } from "@/shared/hooks/useActions";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

export const useDeleteChannel = ({
  channelId,
  serverId,
}: {
  serverId: string;
  channelId: string;
}) => {
  const isOpenWidget = useAppSelector(widgetSelectors.isOpen);
  const { toggleModal, toggleWidget } = useActions();
  const params = useParams();
  const navigate = useNavigate();

  const { mutate, isPending } = useMutation({
    mutationKey: [ECachedKeys.DELETE_CHANNEL, serverId, channelId],
    mutationFn: deleteChannel,
    onMutate: () => {
      const previousChannels = queryClient.getQueryData<IChannel[]>([
        ECachedKeys.SERVER_CHANNELS,
        serverId,
      ]);

      queryClient.setQueryData<IChannel[]>(
        [ECachedKeys.SERVER_CHANNELS, serverId],
        (old = []) => old.filter((channel) => channel.id !== channelId)
      );

      return { previousChannels };
    },
    onError: (_, __, context) => {
      queryClient.setQueryData(
        [ECachedKeys.SERVER_CHANNELS, serverId],
        context?.previousChannels
      );
    },
    onSuccess: () => {
      const remainingChannels = queryClient.getQueryData<IChannel[]>([
        ECachedKeys.SERVER_CHANNELS,
        serverId,
      ]);

      if (params.channelId === channelId) {
        const firstTextChannel = remainingChannels?.find(
          (channel) => channel.type === EChannelType.TEXT
        );

        if (firstTextChannel) {
          navigate(
            `${ERouteNames.CHANNELS_ROUTE}/${serverId}/${firstTextChannel?.id}`,
            { replace: true }
          );
        } else {
          navigate(`${ERouteNames.CHANNELS_ROUTE}/${serverId}`, {
            replace: true,
          });
        }
      }

      toggleModal(false);
      if (isOpenWidget) {
        toggleWidget(false);
      }
    },
  });

  return {
    isPending,
    deleteChannel: mutate,
  };
};
