import { IChannel } from "@/entities/channel/types/types";
import { IServerDto } from "@/entities/server/types/types";
import { ServerChannel } from "@/features/server/ui/serverChannel";
import { EMemberRole } from "@/shared/libs/utils/memberVariables";
import React, { FC, useMemo } from "react";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { ServerSection } from "@/features/server/ui/serverSection";

interface IVoiceChannelList {
  audioChannels: Array<IChannel>;
  server: IServerDto;
  role: EMemberRole;
}

export const VoiceChannelList: FC<IVoiceChannelList> = React.memo(
  ({ audioChannels, role, server }) => {
    const memoizedServer = useMemo(() => server, [server]);
    const memoizedAudioChannels = useMemo(() => audioChannels, [audioChannels]);

    return (
      <div className="mb-2">
        <ServerSection
          sectionType="channels"
          label="Voice Channels"
          channelType={EChannelType.VOICE}
          role={role}
          server={server}
        />
        {memoizedAudioChannels.map((channel) => (
          <ServerChannel
            key={channel.id}
            channel={channel}
            role={role}
            server={memoizedServer}
          />
        ))}
      </div>
    );
  }
);
