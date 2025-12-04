import { IChannel } from "@/entities/channel/types/types";
import React, { FC, useMemo } from "react";
import { EChannelType } from "@/shared/libs/utils/channelVariables";
import { EMemberRole } from "@/shared/libs/utils/memberVariables";
import { IServerDto } from "@/entities/server/types/types";
import { ServerSection } from "@/features/server/ui/serverSection";
import { ServerChannel } from "@/features/server/ui/serverChannel";

interface ITextChannelList {
  textChannels: Array<IChannel>;
  server: IServerDto;
  role: EMemberRole;
}

export const TextChannelList: FC<ITextChannelList> = React.memo(
  ({ textChannels, role, server }) => {
    const memoizedServer = useMemo(() => server, [server]);
    const memoizedTextChannels = useMemo(() => textChannels, [textChannels]);

    return (
      <div className="mb-2">
        <ServerSection
          sectionType="channels"
          label="Text Channels"
          channelType={EChannelType.TEXT}
          role={role}
          server={memoizedServer}
        />
        {memoizedTextChannels.map((channel) => (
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
