import { IChannel } from "@/entities/channel/types/types";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { IMember } from "@/entities/server/types/types";

export const filterChannelByType = (
  channels: Array<IChannel>,
  members: Array<IMember>
) => {
  const filterChannels = channels?.reduce(
    (acc, item) => {
      if (item.type === EChannelType.VOICE) {
        acc.audioChannels.push(item);
      }

      if (item.type === EChannelType.TEXT) {
        acc.textChannels.push(item);
      }

      return acc;
    },
    {
      textChannels: [] as Array<IChannel>,
      audioChannels: [] as Array<IChannel>,
      videoChannels: [] as Array<IChannel>,
    }
  );

  return {
    channels: filterChannels,
    members,
  };
};
