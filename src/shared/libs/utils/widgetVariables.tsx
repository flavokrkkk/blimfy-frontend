import { JSX } from "react";
import { ServerSettingWidget } from "@/features/server/ui/serverSettingWidget";
import { ChannelSettingWidget } from "@/features/channel/ui/channelSettingWidget";
import { UserSettingWidget } from "@/features/user/ui/userSettingWidget";

export const enum EWidgetVariables {
  SERVER_SETTING = "serverSetting",
  USER_SETTING = "userSetting",
  CHANNEL_SETTING = "channelSetting",
}

export const widgetComponents: Record<EWidgetVariables, JSX.Element> = {
  [EWidgetVariables.SERVER_SETTING]: <ServerSettingWidget />,
  [EWidgetVariables.USER_SETTING]: <UserSettingWidget />,
  [EWidgetVariables.CHANNEL_SETTING]: <ChannelSettingWidget />,
};

export const getWidgetComponent = (type: EWidgetVariables): React.ReactNode => {
  return widgetComponents[type];
};
