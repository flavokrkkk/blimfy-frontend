import { IChannel } from "@/entities/channel/types/types";
import { cn } from "@/shared";
import React, { FC } from "react";
import { Settings } from "lucide-react";
import { useActions } from "@/shared/hooks/useActions";
import { IServerDto } from "@/entities/server/types/types";
import { EMemberRole } from "@/shared/libs/utils/memberVariables";
import { useNavigate, useParams } from "react-router-dom";
import TooltipAction from "@/shared/ui/tooltipAction";
import { iconMapParse } from "../libs/channelIcons";
import { ERouteNames } from "@/shared/libs/utils/routeVariables";
import { EWidgetVariables } from "@/shared/libs/utils/widgetVariables";
import { useAppSelector } from "@/shared/hooks/useAppSelector";
import { mediaRoomToolSliceSelectorsCache } from "@/entities/mediaRoom/models/store/selectors";

interface IServerChannel {
  channel: IChannel;
  server: IServerDto;
  role: EMemberRole;
}

export const ServerChannel: FC<IServerChannel> = ({ server, channel }) => {
  const params = useParams();
  const navigate = useNavigate();

  const { setOpenWidget, clearLastRoomContext } = useActions();
  const lastRoomContext = useAppSelector(
    mediaRoomToolSliceSelectorsCache.lastRoomContext
  );

  const Icon = iconMapParse[channel.type];

  const handleSettingChannnel = (event: React.MouseEvent<SVGSVGElement>) => {
    event.stopPropagation();
    setOpenWidget({
      type: EWidgetVariables.CHANNEL_SETTING,
      data: { server, channel },
      isOpen: true,
    });
  };

  const handleNavigation = () => {
    if (params?.channelId !== channel.id) {
      navigate(
        `/${ERouteNames.CHANNELS_ROUTE}/${params?.serverId}/${channel.id}`
      );
      if (channel.id === lastRoomContext?.chatId) {
        clearLastRoomContext();
      }
    }
  };
  return (
    <section>
      <button
        className={cn(
          "group px-2 py-2 rounded-lg flex disabled:cursor-pointer items-center gap-x-2 w-full hover:bg-gray-mode-500 transition mb-1",
          params?.channelId === channel.id && "bg-gray-mode-600 text-white"
        )}
        onClick={handleNavigation}
      >
        <Icon
          className={cn(
            "flex-shrink-0 w-5 h-5 text-zinc-400",
            params?.channelId === channel.id && "text-white"
          )}
        />
        <p
          className={cn(
            "line-clamp-1 font-medium text-sm text-zinc-400 group-hover:text-zinc-300 transition-all",
            params?.channelId === channel.id &&
              "text-zinc-200 group-hover:text-white"
          )}
        >
          {channel.name}
        </p>
        <div className="ml-auto flex items-center gap-x-2">
          <TooltipAction side="top" label="Настроить канал">
            <Settings
              className={cn(
                "hidden group-hover:block w-4 h-4 text-zinc-400 hover:text-zinc-300 transition-all",
                params?.channelId === channel.id && "block text-white"
              )}
              onClick={handleSettingChannnel}
            />
          </TooltipAction>
        </div>
      </button>
    </section>
  );
};
