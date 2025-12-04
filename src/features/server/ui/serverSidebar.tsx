import { ServerHeader } from "./serverHeader";
import { ScrollArea } from "@/shared/ui/scrollArea";
import { filterChannelByType } from "../libs/filterChannelByType";
import { EMemberRole } from "@/shared/libs/utils/memberVariables";
import { ServerEvents } from "./serverEvents";
import { Separator } from "@/shared/ui/separator";
import { IMember, IServerDto } from "@/entities/server/types/types";
import { IChannel } from "@/entities/channel/types/types";
import { FC, useMemo } from "react";
import { ICurrentUser } from "@/entities/user/types";
import { TextChannelList } from "@/features/channel/ui/textChannelsList";
import { VoiceChannelList } from "@/features/channel/ui/voiceChannelsList";

interface IServerSideBar {
  currentUser: ICurrentUser;
  currentServer: IServerDto;
  serverMembers: IMember[];
  serverChannels: IChannel[];
}

export const ServerSidebar: FC<IServerSideBar> = ({
  currentServer,
  currentUser,
  serverChannels,
  serverMembers,
}) => {
  const { channels } = useMemo(
    () => filterChannelByType(serverChannels, serverMembers),
    [serverChannels, serverMembers, currentUser]
  );

  return (
    <div className="flex flex-col h-full text-primary w-full">
      <ServerHeader
        server={currentServer}
        role={EMemberRole.ADMIN}
        currentUser={currentUser}
      />
      <ScrollArea className="flex-1 px-2">
        <div className="mt-2">
          <ServerEvents />
        </div>
        <Separator className="bg-neutral-800 rounded-md my-2" />
        {!!channels?.textChannels.length && (
          <TextChannelList
            role={EMemberRole.ADMIN}
            server={currentServer}
            textChannels={channels.textChannels}
          />
        )}
        {!!channels?.audioChannels.length && (
          <VoiceChannelList
            role={EMemberRole.ADMIN}
            server={currentServer}
            audioChannels={channels.audioChannels}
          />
        )}
      </ScrollArea>
    </div>
  );
};
