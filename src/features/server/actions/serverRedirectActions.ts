import { IChannel } from "@/entities/channel/types/types";
import { getAllChannelsServer } from "@/entities/server/libs/serverService";
import { queryClient } from "@/shared";
import { ECachedKeys } from "@/shared/libs/utils/cacheKeys";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { LoaderFunctionArgs, redirect } from "react-router-dom";

const getFirstChannel = (channels: Array<IChannel>) =>
  channels.find((channel) => channel.type === EChannelType.TEXT);

export const serverRedirectAction = async ({
  params: { serverId, channelId },
}: LoaderFunctionArgs) => {
  if (channelId) return null;
  if (!serverId) throw new Response("Server ID required", { status: 400 });

  const loadChannels = async () => {
    const cached = queryClient.getQueryData<IChannel[]>([
      ECachedKeys.SERVER_CHANNELS,
      serverId,
    ]);

    return cached || (await getAllChannelsServer({ serverId }));
  };

  const channels = await loadChannels();
  const firstChannel = getFirstChannel(channels);

  if (!firstChannel) return null;

  queryClient.setQueryData([ECachedKeys.SERVER_CHANNELS, serverId], channels);

  return redirect(
    `/${ERouteNames.CHANNELS_ROUTE}/${serverId}/${firstChannel.id}`
  );
};
